import crypto from "crypto";

export const INITIAL_TTL_MS = 3 * 24 * 60 * 60 * 1000; // 3 days
export const OPENED_TTL_MS = 60 * 60 * 1000; // 1 hour after first click
export const MAX_ACTIVE_KEYS = 50; // Bounded cap to prevent hanging keys

const GLOBAL_STORE_KEY = "__paulReplyTokenStore";

export function resolveSigningSecret() {
  if (process.env.REPLY_SECRET) return process.env.REPLY_SECRET;
  if (process.env.EMAIL_PASS) {
    return crypto
      .createHash("sha256")
      .update(`paul-reply-token-v1:${process.env.EMAIL_PASS}`)
      .digest("hex");
  }
  return "";
}

function getStore() {
  if (!globalThis[GLOBAL_STORE_KEY]) {
    globalThis[GLOBAL_STORE_KEY] = new Map();
  }
  return globalThis[GLOBAL_STORE_KEY];
}

function getSigningKey(secret) {
  return crypto.createHash("sha256").update(String(secret)).digest();
}

function base64UrlEncode(input) {
  return Buffer.from(input).toString("base64url");
}

function base64UrlDecode(input) {
  return Buffer.from(String(input), "base64url").toString("utf8");
}

function signPayload(encodedPayload, secret) {
  return crypto
    .createHmac("sha256", getSigningKey(secret))
    .update(encodedPayload)
    .digest("base64url");
}

/**
 * Remove expired/used tokens and enforce MAX_ACTIVE_KEYS (FIFO eviction).
 */
export function pruneTokenStore(now = Date.now()) {
  const store = getStore();

  for (const [jti, entry] of store.entries()) {
    if (!entry || entry.used || entry.expiresAt <= now) {
      store.delete(jti);
    }
  }

  while (store.size > MAX_ACTIVE_KEYS) {
    const oldestKey = store.keys().next().value;
    if (!oldestKey) break;
    store.delete(oldestKey);
  }
}

export function getTokenStoreStats() {
  pruneTokenStore();
  return {
    activeCount: getStore().size,
    maxKeys: MAX_ACTIVE_KEYS,
  };
}

/**
 * Mint a signed HMAC reply token (default TTL: 3 days) and register its jti
 * in the bounded token store Map.
 */
export function mintReplyToken({
  to = "",
  name = "",
  scope = "",
  secret,
  ttlMs = INITIAL_TTL_MS,
  jti = crypto.randomBytes(12).toString("hex"),
  openedAt = null,
}) {
  if (!secret) {
    throw new Error("REPLY_SECRET is required to mint a reply token.");
  }

  const now = Date.now();
  const expiresAt = now + ttlMs;
  const payload = {
    jti,
    to: String(to).trim(),
    name: String(name).trim(),
    scope: String(scope).trim(),
    iat: now,
    exp: expiresAt,
    openedAt,
  };

  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signature = signPayload(encodedPayload, secret);
  const token = `${encodedPayload}.${signature}`;

  pruneTokenStore(now);
  const store = getStore();
  store.set(jti, {
    jti,
    to: payload.to,
    name: payload.name,
    scope: payload.scope,
    createdAt: now,
    expiresAt,
    openedAt,
    used: false,
  });
  pruneTokenStore(now);

  return { token, jti, expiresAt };
}

/**
 * Verify token signature, expiration, and store status (revoked / used / shortened).
 */
export function verifyReplyToken(token, secret) {
  if (!secret) {
    return { valid: false, reason: "server_not_configured" };
  }
  if (!token || typeof token !== "string") {
    return { valid: false, reason: "missing" };
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return { valid: false, reason: "malformed" };
  }

  const [encodedPayload, providedSig] = parts;
  const expectedSig = signPayload(encodedPayload, secret);

  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false, reason: "invalid_signature" };
  }

  let payload;
  try {
    payload = JSON.parse(base64UrlDecode(encodedPayload));
  } catch {
    return { valid: false, reason: "malformed" };
  }

  const now = Date.now();
  if (!payload?.jti || !payload?.exp || payload.exp <= now) {
    return { valid: false, reason: "expired" };
  }

  pruneTokenStore(now);
  const entry = getStore().get(payload.jti);

  if (entry) {
    if (entry.used) {
      return { valid: false, reason: "used" };
    }
    if (entry.expiresAt <= now) {
      getStore().delete(payload.jti);
      return { valid: false, reason: "expired" };
    }
  }

  return { valid: true, payload, entry: entry || null };
}

/**
 * Called when the owner opens /reply?token=... from the email button.
 * Shrinks the token's remaining lifetime to at most 1 hour and returns
 * a freshly signed 1-hour activeToken bound to the same jti.
 */
export function claimReplyToken(token, secret) {
  const check = verifyReplyToken(token, secret);
  if (!check.valid) return check;

  const { payload, entry } = check;
  const now = Date.now();
  const baseExp = entry ? Math.min(entry.expiresAt, payload.exp) : payload.exp;
  const openedAt = entry?.openedAt || payload.openedAt || now;
  const shortExp = Math.min(baseExp, openedAt + OPENED_TTL_MS);

  if (shortExp <= now) {
    getStore().delete(payload.jti);
    return { valid: false, reason: "expired" };
  }

  const remainingMs = Math.max(1000, shortExp - now);
  const { token: activeToken } = mintReplyToken({
    to: payload.to,
    name: payload.name,
    scope: payload.scope,
    secret,
    ttlMs: remainingMs,
    jti: payload.jti,
    openedAt,
  });

  return {
    valid: true,
    activeToken,
    data: {
      jti: payload.jti,
      to: payload.to,
      name: payload.name,
      scope: payload.scope,
      expiresAt: shortExp,
      openedAt,
      alreadyOpened: Boolean(entry?.openedAt || payload.openedAt),
    },
  };
}

/**
 * Mark a token as single-use consumed after the reply email is sent
 * and remove it from the active Map.
 */
export function consumeReplyToken(jti) {
  if (!jti) return;
  const store = getStore();
  const entry = store.get(jti);
  if (entry) {
    entry.used = true;
    store.delete(jti);
  }
  pruneTokenStore();
}
