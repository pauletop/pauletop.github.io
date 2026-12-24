"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import emailjs from "@emailjs/browser";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  ScrollDivider,
  SeigaihaWave,
  VerticalStamp,
} from "@/components/EastAsianOrnaments";
import Social from "@/components/Social";
import { CONTACT_SCOPES, QUICK_PROMPTS, SITE } from "@/lib/data";

function matchScopeFromQuery(raw) {
  if (!raw) return "";
  const lower = raw.toLowerCase();
  if (lower.includes("web")) return "Web App / Landing Page";
  if (lower.includes("python") || lower.includes("data"))
    return "Python Script / Automation";
  if (lower.includes("backend") || lower.includes("api"))
    return "Backend API / Database";
  if (lower.includes("ai") || lower.includes("llm") || lower.includes("vision"))
    return "AI / Gemini Integration";
  if (lower.includes("review") || lower.includes("debug"))
    return "Code Review / Debugging";
  return "Other";
}

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [scope, setScope] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [copiedField, setCopiedField] = useState("");
  const [dialog, setDialog] = useState({
    open: false,
    tone: "success",
    title: "",
    description: "",
  });

  useEffect(() => {
    const matched = matchScopeFromQuery(searchParams.get("scope"));
    if (matched) setScope(matched);
  }, [searchParams]);

  const copyText = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setDialog({
        open: true,
        tone: "error",
        title: "Email service not configured",
        description: `Please email me directly at ${SITE.email} so I don't miss your message.`,
      });
      return;
    }

    const basePayload = {
      title: "Freelance or remote inquiry",
      time: new Date().toLocaleString("en-US", {
        timeZone: "Asia/Ho_Chi_Minh",
        dateStyle: "medium",
        timeStyle: "short",
      }),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || "Not provided",
      choice: scope || "General inquiry",
      message: message.trim(),
    };

    setSubmitting(true);
    try {
      // Mint a 3-day token via /api/replyToken (falls back to mailto if unavailable)
      let replyUrl = `mailto:${encodeURIComponent(
        basePayload.email
      )}?subject=${encodeURIComponent(
        `Re: ${basePayload.choice} - Portfolio Inquiry`
      )}`;

      try {
        const tokenRes = await fetch("/api/replyToken", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: basePayload.email,
            name: basePayload.name,
            scope: basePayload.choice,
          }),
        });
        if (tokenRes.ok) {
          const tokenData = await tokenRes.json();
          if (tokenData.replyUrl) {
            replyUrl = tokenData.replyUrl;
          }
        }
      } catch {
        // Keep mailto fallback so contact submission still succeeds
      }

      await emailjs.send(
        serviceId,
        templateId,
        { ...basePayload, reply_url: replyUrl },
        { publicKey }
      );

      setDialog({
        open: true,
        tone: "success",
        title: "Message sent",
        description:
          "Thanks for reaching out. I usually respond within 24 hours (GMT+7).",
      });
      setName("");
      setEmail("");
      setPhone("");
      setScope("");
      setMessage("");
    } catch {
      setDialog({
        open: true,
        tone: "error",
        title: "Could not send message",
        description: `Something went wrong with the form service. Please write directly to ${SITE.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-x-clip">
      <BambooSprig className="hidden md:block absolute top-4 right-6 lg:right-12 w-28 h-40 text-jade/20 dark:text-jade/15 pointer-events-none" />

      <div className="container mx-auto py-12 lg:py-16 space-y-12 relative z-10">
        {/* Header */}
        <header className="flex items-start gap-5 max-w-3xl">
          <VerticalStamp
            kanji="肆・連絡"
            className="hidden sm:flex pt-1.5 opacity-80 shrink-0"
          />
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-seal">
              Start a Conversation
            </p>
            <h1 className="section-title font-display font-bold text-ink">
              Let&apos;s build something{" "}
              <span className="italic text-seal hover:text-jade transition-colors duration-300 cursor-default">
                reliable
              </span>{" "}
              together.
            </h1>
            <p className="text-base sm:text-lg text-ink-muted max-w-[62ch]">
              Available for freelance tasks, short contracts, automation
              scripts, and remote collaborations. Replies within 24 hours from
              Ho Chi Minh City (GMT+7).
            </p>
          </div>
        </header>

        <ScrollDivider label="書簡 · Correspondence" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Traditional Washi Letter Sheet Form */}
          <div className="lg:col-span-7 group shoji-panel overflow-hidden">
            <LatticeCorners size={18} />
            <SeigaihaWave className="h-5 w-full text-line-strong/30" />

            <form
              onSubmit={handleSubmit}
              aria-labelledby="contact-form-heading"
              className="p-6 sm:p-9 space-y-6"
            >
              <div className="space-y-1">
                <h2
                  id="contact-form-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-ink"
                >
                  Send a project brief
                </h2>
                <p className="text-sm text-ink-muted">
                  Fields marked with <span className="text-seal">*</span> are
                  required.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-ink"
                  >
                    Your name <span className="text-seal">*</span>
                  </label>
                  <Input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Tran"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-ink"
                  >
                    Email address <span className="text-seal">*</span>
                  </label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-ink"
                  >
                    Phone / WhatsApp{" "}
                    <span className="text-ink-subtle font-normal text-xs">
                      (optional)
                    </span>
                  </label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+84 ..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-scope"
                    className="block text-sm font-medium text-ink"
                  >
                    What do you need? <span className="text-seal">*</span>
                  </label>
                  <Select value={scope} onValueChange={setScope} required>
                    <SelectTrigger
                      id="contact-scope"
                      aria-label="Project scope"
                    >
                      <SelectValue placeholder="Choose a topic" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Engagement type</SelectLabel>
                        {CONTACT_SCOPES.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <input type="hidden" name="choice" value={scope} />
                </div>
              </div>

              {/* Starter prompt chips */}
              <div className="space-y-2">
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ink-subtle">
                  Quick message starters
                </span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setMessage(preset.text)}
                      className="border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink-muted hover:border-seal hover:text-seal transition-colors cursor-pointer"
                    >
                      + {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-ink"
                >
                  Project details <span className="text-seal">*</span>
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Share a quick summary of what you want built, any existing repo/tools, and your rough timeline..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-ink-subtle">
                  Prefer email directly?{" "}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-ink hover:text-seal underline underline-offset-2"
                  >
                    {SITE.email}
                  </a>
                </p>

                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 sm:min-w-[170px]"
                >
                  <span>{submitting ? "Sending..." : "Send brief"}</span>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>

          {/* Open Right-Hand Ledger Sidebar (sits directly on the washi paper, no stacked cards) */}
          <aside className="lg:col-span-5 lg:border-l lg:border-line lg:pl-10 space-y-8">
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-seal">
                  連絡先 · Direct
                </p>
                <h2 className="font-display text-2xl font-bold text-ink">
                  Direct channels
                </h2>
              </div>

              <ul className="divide-y divide-line border-y border-line">
                <li className="py-4 flex items-start gap-4">
                  <div className="h-9 w-9 border border-line bg-surface/60 flex items-center justify-center text-seal shrink-0 mt-0.5">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                      Email
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <a
                        href={`mailto:${SITE.email}`}
                        className="text-sm sm:text-base font-medium text-ink hover:text-seal transition-colors break-all"
                      >
                        {SITE.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(SITE.email, "email")}
                        aria-label="Copy email address"
                        className="text-ink-subtle hover:text-seal transition-colors cursor-pointer"
                      >
                        {copiedField === "email" ? (
                          <Check className="h-3.5 w-3.5 text-jade" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </li>

                <li className="py-4 flex items-start gap-4">
                  <div className="h-9 w-9 border border-line bg-surface/60 flex items-center justify-center text-seal shrink-0 mt-0.5">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                      Phone / Zalo
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onMouseEnter={() => setPhoneRevealed(true)}
                        onMouseLeave={() => setPhoneRevealed(false)}
                        onFocus={() => setPhoneRevealed(true)}
                        onBlur={() => setPhoneRevealed(false)}
                        onClick={() => copyText(SITE.phoneFull, "phone")}
                        title="Hover to reveal, click to copy"
                        className="text-sm sm:text-base font-medium text-ink hover:text-seal transition-colors cursor-pointer"
                      >
                        {phoneRevealed ? SITE.phoneDisplay : SITE.phoneMasked}
                      </button>
                      {copiedField === "phone" && (
                        <span
                          role="status"
                          className="font-mono text-[11px] text-jade"
                        >
                          Copied
                        </span>
                      )}
                    </div>
                  </div>
                </li>

                <li className="py-4 flex items-start gap-4">
                  <div className="h-9 w-9 border border-line bg-surface/60 flex items-center justify-center text-seal shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                      Location &amp; Timezone
                    </p>
                    <p className="text-sm sm:text-base font-medium text-ink">
                      {SITE.location}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                  Elsewhere
                </p>
                <Social />
              </div>
            </div>

            {/* Subtle left-accent callout instead of a second card */}
            <div className="border-l-2 border-jade pl-5 py-1 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-jade">
                Also hiring for MLE?
              </p>
              <p className="text-sm text-ink-muted leading-relaxed">
                My dedicated single-page profile covers ML engineering, deep
                learning research, and full-time roles.
              </p>
              <a
                href={SITE.mlePortfolioUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-seal hover:text-seal-hover pt-1"
              >
                <span>Open nmphux.github.io/nmphux</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>

        {/* Confirmation dialog */}
        <AlertDialog
          open={dialog.open}
          onOpenChange={(open) => setDialog((prev) => ({ ...prev, open }))}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle
                className={
                  dialog.tone === "error" ? "text-seal" : "text-jade"
                }
              >
                {dialog.title}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {dialog.description}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Close</AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto py-16 text-sm text-ink-muted">
          Loading contact form...
        </div>
      }
    >
      <ContactFormInner />
    </Suspense>
  );
}
