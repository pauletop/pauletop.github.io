"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import emailjs from "@emailjs/browser";
import {
  Check,
  Clock,
  Copy,
  Lock,
  Monitor,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  BambooSprig,
  LatticeCorners,
  SeigaihaWave,
  VerticalStamp,
} from "@/components/EastAsianOrnaments";
import { buildReplyEmailHtml } from "@/lib/replyEmailTemplate";
import { SITE } from "@/lib/data";

const REPLY_PRESETS = [
  {
    id: "ack",
    label: "Acknowledge & Scope",
    apply: ({ name, scope }) => ({
      greeting: `Hi ${name || "there"},`,
      subject: `Re: ${scope || "Portfolio Inquiry"} — Next steps`,
      body: `Thank you for reaching out about ${
        scope || "your project"
      }. I reviewed your brief and would be glad to help build this cleanly and reliably.\n\nBefore I put together a firm estimate and timeline, could you share a few quick details on your target launch window, any existing repo or design references, and the main user flow you want prioritized first?`,
      nextSteps:
        "Share target timeline and any design or codebase links\nI will reply with a concise scope breakdown and fixed quote\nWe confirm milestones and kick off asynchronously (or via a short call)",
      signoff: "Warm regards,",
    }),
  },
  {
    id: "quote",
    label: "Quote & Timeline",
    apply: ({ name, scope }) => ({
      greeting: `Hi ${name || "there"},`,
      subject: `Proposal: ${scope || "Project Scope"}`,
      body: `Thanks again for the clear brief. Based on what you shared, I can take this on with a straightforward delivery schedule and clean handoff documentation.\n\nEstimated effort: [X days / weeks] with daily async updates and a staging preview before final handover.`,
      nextSteps:
        "Milestone 1: Architecture setup & core feature draft\nMilestone 2: UI polish, edge-case handling & testing\nMilestone 3: Production deploy & concise handoff notes",
      signoff: "Best regards,",
    }),
  },
  {
    id: "followup",
    label: "Gentle Follow-Up",
    apply: ({ name, scope }) => ({
      greeting: `Hi ${name || "there"},`,
      subject: `Checking in: ${scope || "Your Inquiry"}`,
      body: `Just following up lightly on my previous note regarding ${
        scope || "your project"
      }.\n\nNo rush at all — if the timeline shifted or you would like to start with a smaller first milestone, feel free to reply anytime and I can adapt the plan.`,
      nextSteps: "",
      signoff: "Best,",
    }),
  },
  {
    id: "decline",
    label: "Polite Decline",
    apply: ({ name, scope }) => ({
      greeting: `Hi ${name || "there"},`,
      subject: `Re: ${scope || "Portfolio Inquiry"}`,
      body: `Thank you for thinking of me for ${
        scope || "this project"
      }. Unfortunately, my current schedule is fully committed, so I would not be able to give this the focus it deserves right now.\n\nWishing you a smooth launch, and feel free to keep in touch for future rounds.`,
      nextSteps: "",
      signoff: "Warmly,",
    }),
  },
];

function formatCountdown(msLeft) {
  if (msLeft <= 0) return "00:00";
  const totalSec = Math.floor(msLeft / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function ReplyComposerInner() {
  const searchParams = useSearchParams();
  const rawToken = searchParams.get("token") || "";

  // authStatus: "checking" | "ready" | "locked" | "sent"
  const [authStatus, setAuthStatus] = useState("checking");
  const [authError, setAuthError] = useState("");
  const [activeToken, setActiveToken] = useState("");
  const [expiresAt, setExpiresAt] = useState(null);
  const [nowTick, setNowTick] = useState(() => Date.now());

  const [to, setTo] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [scope, setScope] = useState("");
  const [subject, setSubject] = useState("");
  const [greeting, setGreeting] = useState("");
  const [body, setBody] = useState("");
  const [nextSteps, setNextSteps] = useState("");
  const [signoff, setSignoff] = useState("Warm regards,");
  const [ctaLabel, setCtaLabel] = useState("");
  const [ctaUrl, setCtaUrl] = useState("");
  const [sendCopy, setSendCopy] = useState(true);

  const [previewMode, setPreviewMode] = useState("desktop");
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [dialog, setDialog] = useState({
    open: false,
    tone: "success",
    title: "",
    description: "",
  });

  const claimedRef = useRef(false);

  // Claim & shorten token to 1 hour automatically on open
  useEffect(() => {
    if (claimedRef.current) return;

    if (!rawToken) {
      setAuthStatus("locked");
      setAuthError(
        "This composer can only be unlocked by clicking the Reply button inside an inquiry email."
      );
      return;
    }

    claimedRef.current = true;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/replyToken", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: rawToken }),
        });
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;

        if (!res.ok) {
          claimedRef.current = false;
          setAuthStatus("locked");
          setAuthError(
            data.message ||
              "Your reply link is invalid, expired, or has already been used."
          );
          return;
        }

        setActiveToken(data.token);
        setExpiresAt(data.expiresAt);
        setTo(data.recipientEmail || "");
        setRecipientName(data.recipientName || "");
        setScope(data.scope || "Portfolio Inquiry");
        setGreeting(`Hi ${data.recipientName || "there"},`);
        setSubject(
          `Re: ${data.scope || "Portfolio Inquiry"} — Next steps`
        );
        setAuthStatus("ready");

        // Strip raw 3-day token from browser address bar for hygiene
        try {
          window.history.replaceState({}, "", "/reply");
        } catch {
          // ignore
        }
      } catch {
        if (cancelled) return;
        claimedRef.current = false;
        setAuthStatus("locked");
        setAuthError(
          "Could not verify your reply link right now. Please try again."
        );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [rawToken]);

  // Live 1-second countdown timer once unlocked
  useEffect(() => {
    if (authStatus !== "ready" || !expiresAt) return;
    const id = setInterval(() => {
      const now = Date.now();
      setNowTick(now);
      if (now >= expiresAt) {
        setAuthStatus("locked");
        setAuthError(
          "Your 1-hour reply session has expired. Open the link from a newer email to reply."
        );
        clearInterval(id);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [authStatus, expiresAt]);

  const msLeft = expiresAt ? Math.max(0, expiresAt - nowTick) : 0;

  const applyPreset = (preset) => {
    const next = preset.apply({
      name: recipientName.trim(),
      scope: scope.trim(),
    });
    setGreeting(next.greeting);
    setSubject(next.subject);
    setBody(next.body);
    setNextSteps(next.nextSteps);
    setSignoff(next.signoff);
  };

  const previewHtml = useMemo(
    () =>
      buildReplyEmailHtml({
        recipientName: recipientName.trim(),
        scope: scope.trim(),
        subject: subject.trim(),
        greeting: greeting.trim(),
        body,
        nextSteps,
        signoff: signoff.trim(),
        ctaLabel: ctaLabel.trim(),
        ctaUrl: ctaUrl.trim(),
      }),
    [
      recipientName,
      scope,
      subject,
      greeting,
      body,
      nextSteps,
      signoff,
      ctaLabel,
      ctaUrl,
    ]
  );

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(previewHtml);
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (submitting || authStatus !== "ready" || !activeToken) return;

    const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
    const replyTemplateId = process.env.NEXT_PUBLIC_REPLY_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;

    if (!serviceId || !replyTemplateId || !publicKey) {
      setDialog({
        open: true,
        tone: "error",
        title: "EmailJS reply template not configured",
        description:
          "Please add NEXT_PUBLIC_REPLY_TEMPLATE_ID (along with NEXT_PUBLIC_SERVICE_ID and NEXT_PUBLIC_PUBLIC_KEY) in Vercel Environment Variables and redeploy.",
      });
      return;
    }

    setSubmitting(true);
    try {
      await emailjs.send(
        serviceId,
        replyTemplateId,
        {
          to_email: to.trim(),
          to_name: recipientName.trim() || "there",
          subject: subject.trim(),
          reply_html: previewHtml,
          reply_to: SITE.email,
          cc_email: sendCopy ? SITE.email : "",
        },
        { publicKey }
      );

      // Consume the single-use token immediately after EmailJS succeeds
      try {
        await fetch("/api/replyToken", {
          method: "DELETE",
          headers: { "x-reply-token": activeToken },
        });
      } catch {
        // Ignore cleanup network errors since the email was already sent
      }

      setAuthStatus("sent");
      setActiveToken("");
      setDialog({
        open: true,
        tone: "success",
        title: "Reply dispatched",
        description: `Your Washi/Hanko email was sent via EmailJS to ${to.trim()}${
          sendCopy ? ` (with a copy CC'd to ${SITE.email})` : ""
        }. This single-use link has now been closed.`,
      });
    } catch (err) {
      setDialog({
        open: true,
        tone: "error",
        title: "Could not send reply",
        description:
          err?.text ||
          err?.message ||
          "EmailJS could not send the reply. Check your reply template settings (To Email: {{to_email}}, HTML: {{{reply_html}}}).",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-x-clip">
      <BambooSprig className="hidden md:block absolute top-4 right-6 lg:right-12 w-28 h-40 text-jade/20 dark:text-jade/15 pointer-events-none" />

      <div className="container mx-auto py-10 lg:py-14 space-y-10 relative z-10">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
          <div className="flex items-start gap-5 max-w-3xl">
            <VerticalStamp
              kanji="返・書簡"
              className="hidden sm:flex pt-1.5 opacity-80 shrink-0"
            />
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
                Internal Studio Tool · /reply
              </p>
              <h1 className="section-title font-display font-bold text-ink">
                Compose a{" "}
                <span className="italic text-seal">Washi correspondence</span>
              </h1>
              <p className="text-sm sm:text-base text-ink-muted max-w-[62ch]">
                Auto-unlocked by the single-use link in your inquiry email.
                Links start with a 3-day window and shrink to 1 hour once
                opened.
              </p>
            </div>
          </div>

          {authStatus === "ready" && expiresAt && (
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-2 border border-jade/40 bg-jade/10 text-jade font-mono text-[11px] uppercase tracking-wider shrink-0">
              <ShieldCheck className="w-4 h-4" />
              <span>Unlocked</span>
              <span className="opacity-40">|</span>
              <Clock className="w-3.5 h-3.5" />
              <span>{formatCountdown(msLeft)} left</span>
            </div>
          )}
        </header>

        {/* Checking state */}
        {authStatus === "checking" && (
          <div className="max-w-xl mx-auto my-12 p-10 border border-line bg-surface-elevated text-center space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-seal">
              Verifying reply token...
            </p>
            <p className="text-sm text-ink-muted">
              Validating signature and locking session window to 1 hour.
            </p>
          </div>
        )}

        {/* Locked or Sent state */}
        {(authStatus === "locked" || authStatus === "sent") && (
          <div className="relative max-w-xl mx-auto my-10 p-10 border border-line bg-surface-elevated text-center space-y-4 overflow-hidden">
            <SeigaihaWave className="absolute inset-x-0 top-0 h-5 text-seal/20 border-b border-line" />
            <LatticeCorners className="text-seal/40" />
            <div className="pt-4 flex justify-center">
              <div
                className={`w-12 h-12 flex items-center justify-center border ${
                  authStatus === "sent"
                    ? "border-jade/50 text-jade bg-jade/10"
                    : "border-seal/50 text-seal bg-seal/10"
                }`}
              >
                {authStatus === "sent" ? (
                  <Check className="w-6 h-6" />
                ) : (
                  <Lock className="w-5 h-5" />
                )}
              </div>
            </div>
            <h2 className="font-display text-2xl font-bold text-ink">
              {authStatus === "sent"
                ? "Correspondence Sent"
                : "Reply Link Required"}
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              {authStatus === "sent"
                ? `Your reply to ${to} has been dispatched and this single-use token was cleared from the active store.`
                : authError}
            </p>
          </div>
        )}

        {/* Active 2-column Composer Workspace */}
        {authStatus === "ready" && (
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] gap-8 items-start">
            {/* Left: Composer Sheet */}
            <form
              onSubmit={handleSend}
              className="relative bg-surface-elevated border border-line shadow-sm overflow-hidden"
            >
              <SeigaihaWave className="h-5 text-seal/20 border-b border-line" />
              <LatticeCorners className="text-seal/45" />

              <div className="p-6 sm:p-8 space-y-5">
                {/* Quick Presets */}
                <div className="space-y-2 pb-4 border-b border-line">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    <Sparkles className="w-3.5 h-3.5 text-seal" />
                    Quick Reply Templates
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {REPLY_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyPreset(preset)}
                        className="px-3 py-1.5 border border-line bg-surface hover:border-seal hover:text-seal font-mono text-[11px] tracking-wide text-ink-muted transition-colors"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recipient Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Recipient Email *
                    </label>
                    <Input
                      type="email"
                      required
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      placeholder="client@example.com"
                      className="rounded-none border-line bg-surface"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Recipient Name
                    </label>
                    <Input
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Client name"
                      className="rounded-none border-line bg-surface"
                    />
                  </div>
                </div>

                {/* Scope & Greeting */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Scope / Inquiry Topic
                    </label>
                    <Input
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      placeholder="Web App / Landing Page"
                      className="rounded-none border-line bg-surface"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Greeting Line
                    </label>
                    <Input
                      value={greeting}
                      onChange={(e) => setGreeting(e.target.value)}
                      placeholder={`Hi ${recipientName || "there"},`}
                      className="rounded-none border-line bg-surface"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Email Subject *
                  </label>
                  <Input
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Re: Portfolio Inquiry — Next steps"
                    className="rounded-none border-line bg-surface"
                  />
                </div>

                {/* Body */}
                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Message Body * (blank line = new paragraph)
                  </label>
                  <Textarea
                    required
                    rows={7}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Write your reply here..."
                    className="rounded-none border-line bg-surface resize-y"
                  />
                </div>

                {/* Optional Next Steps */}
                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Proposed Next Steps (optional, one bullet per line)
                  </label>
                  <Textarea
                    rows={3}
                    value={nextSteps}
                    onChange={(e) => setNextSteps(e.target.value)}
                    placeholder={
                      "Share repo or Figma link\nReceive fixed quote within 24h"
                    }
                    className="rounded-none border-line bg-surface resize-y font-mono text-xs"
                  />
                </div>

                {/* Optional CTA & Sign-off */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      CTA Label (opt.)
                    </label>
                    <Input
                      value={ctaLabel}
                      onChange={(e) => setCtaLabel(e.target.value)}
                      placeholder="View Portfolio"
                      className="rounded-none border-line bg-surface"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      CTA URL (opt.)
                    </label>
                    <Input
                      type="url"
                      value={ctaUrl}
                      onChange={(e) => setCtaUrl(e.target.value)}
                      placeholder="https://..."
                      className="rounded-none border-line bg-surface"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Sign-off
                    </label>
                    <Input
                      value={signoff}
                      onChange={(e) => setSignoff(e.target.value)}
                      placeholder="Warm regards,"
                      className="rounded-none border-line bg-surface"
                    />
                  </div>
                </div>

                {/* CC Toggle & Submit */}
                <div className="pt-3 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <label className="inline-flex items-center gap-2 text-xs text-ink-muted cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={sendCopy}
                      onChange={(e) => setSendCopy(e.target.checked)}
                      className="accent-seal w-3.5 h-3.5"
                    />
                    CC copy to {SITE.email} (record)
                  </label>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="rounded-none bg-seal hover:bg-seal-hover text-white font-mono text-xs uppercase tracking-[0.14em] px-6"
                  >
                    <Send className="w-3.5 h-3.5 mr-2" />
                    {submitting ? "Sending..." : "Send Washi Reply"}
                  </Button>
                </div>
              </div>
            </form>

            {/* Right: Live Preview Pane */}
            <div className="border border-line bg-surface-elevated xl:sticky xl:top-24 overflow-hidden">
              <div className="px-4 py-3 border-b border-line bg-surface flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-seal" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                    Live Email Preview
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex border border-line bg-surface-elevated">
                    <button
                      type="button"
                      onClick={() => setPreviewMode("desktop")}
                      aria-label="Desktop preview"
                      className={`px-2.5 py-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                        previewMode === "desktop"
                          ? "bg-ink text-paper"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      <Monitor className="w-3.5 h-3.5" />
                      Desktop
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode("mobile")}
                      aria-label="Mobile preview"
                      className={`px-2.5 py-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                        previewMode === "mobile"
                          ? "bg-ink text-paper"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      390px
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyHtml}
                    className="px-2.5 py-1.5 border border-line bg-surface-elevated hover:border-seal hover:text-seal font-mono text-[10px] uppercase tracking-wider text-ink-muted flex items-center gap-1.5 transition-colors"
                  >
                    {copiedHtml ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-jade" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy HTML
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-4 bg-[#e9e1d0]/60 dark:bg-black/30 flex justify-center">
                <div
                  className={`w-full transition-all duration-300 border border-line/80 bg-[#f4eee1] shadow-sm ${
                    previewMode === "mobile" ? "max-w-[390px]" : "max-w-full"
                  }`}
                >
                  <iframe
                    title="Washi reply email live preview"
                    srcDoc={previewHtml}
                    sandbox=""
                    className="w-full h-[680px] border-0 bg-[#f4eee1]"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <AlertDialog
        open={dialog.open}
        onOpenChange={(open) => setDialog((prev) => ({ ...prev, open }))}
      >
        <AlertDialogContent className="rounded-none border-line bg-surface-elevated">
          <AlertDialogHeader>
            <AlertDialogTitle
              className={`font-display text-2xl ${
                dialog.tone === "error" ? "text-seal" : "text-jade"
              }`}
            >
              {dialog.title}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-ink-muted">
              {dialog.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-none border-line font-mono text-xs uppercase tracking-wider">
              Close
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default function ReplyPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto py-20 text-center font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          Loading reply composer...
        </div>
      }
    >
      <ReplyComposerInner />
    </Suspense>
  );
}
