"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, Bot, MessageCircle, X } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };

const STORAGE_KEY = "su_chat_v1";

const greeting: Msg = {
  role: "assistant",
  content:
    "Hi! 👋 I'm the ScaleUp Web assistant. Ask me about our packages, prices or how we can help your business — in English or বাংলায়।"
};

const suggestions = [
  "Which package fits my Facebook shop?",
  "আপনাদের প্যাকেজের দাম কত?",
  "Can the AI reply to my customers in Bangla?",
  "How long does a website take?"
];

/** Turns [text](url) and bare links into anchors; everything else stays plain text. */
function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s)]+)|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[4]) {
      parts.push(<strong key={key++}>{m[4]}</strong>);
    } else if (m[5]) {
      parts.push(<em key={key++}>{m[5]}</em>);
    } else {
      const label = m[1] ?? m[3];
      const href = m[2] ?? m[3];
      const internal = href.startsWith("/");
      parts.push(
        internal ? (
          <Link key={key++} href={href} className="font-medium underline underline-offset-2">
            {label}
          </Link>
        ) : (
          <a key={key++} href={href} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2">
            {label.replace(/^https?:\/\//, "").slice(0, 40)}
          </a>
        )
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function ChatWidget() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Msg[]>([greeting]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const listRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLTextAreaElement>(null);

  // Keep the conversation while the visitor moves between pages.
  React.useEffect(() => {
    const t = setTimeout(() => {
      try {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) setMessages(JSON.parse(saved));
      } catch {
        /* ignore */
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);
  React.useEffect(() => {
    try {
      // Skip the lone greeting so the first render never overwrites a saved chat.
      if (messages.length > 1) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      /* ignore */
    }
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  React.useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const content = text.trim().slice(0, 1200);
    if (!content || loading) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The greeting is UI only; the model starts from the first real message.
        body: JSON.stringify({ messages: next.filter((m) => m !== greeting && m.content !== greeting.content) })
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      let reply = data.reply;
      if (!reply) {
        reply =
          data.error === "slow_down"
            ? "You're sending messages quickly — please wait a minute and try again, or message us on WhatsApp."
            : `I can't answer right now. Please message us on WhatsApp — a real person replies fast: [Open WhatsApp](${getWhatsAppUrl("Hi ScaleUp Web! I have a question.")})`;
      }
      setMessages((m) => [...m, { role: "assistant", content: reply! }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: `Connection problem. Please try again, or [message us on WhatsApp](${getWhatsAppUrl()}).` }
      ]);
    } finally {
      setLoading(false);
    }
  }

  const onlyGreeting = messages.length === 1;

  return (
    <>
      {/* Launcher */}
      <button
        data-track="chat"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Chat with ScaleUp Web"}
        aria-expanded={open}
        className={cn(
          "fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2.5 rounded-full pl-4 pr-5 text-sm font-medium shadow-2xl shadow-black/40 transition-colors duration-300",
          open ? "border border-line bg-surface text-fg" : "bg-brand-gradient text-white shadow-[0_14px_34px_-10px_rgba(37,99,235,0.75)]"
        )}
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask us anything"}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Chat with the ScaleUp Web assistant"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-3 bottom-24 z-50 flex max-h-[min(640px,calc(100svh-7.5rem))] flex-col overflow-hidden rounded-[1.5rem] border border-line-strong bg-surface shadow-[0_30px_90px_-20px_rgba(0,0,0,0.55)] sm:inset-x-auto sm:right-5 sm:w-[390px]"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Bot className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-fg">ScaleUp assistant</div>
                <div className="flex items-center gap-1.5 text-xs text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" /> AI · answers in seconds
                </div>
              </div>
              <a
                href={getWhatsAppUrl("Hi ScaleUp Web! I'd like to talk to a person.")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-[#25D366]/50 hover:text-fg"
              >
                Talk to a human
              </a>
            </div>

            {/* Messages */}
            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-5" aria-live="polite">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed",
                    m.role === "user"
                      ? "ml-auto rounded-br-md bg-brand-gradient text-white"
                      : "rounded-bl-md bg-surface-2 text-fg"
                  )}
                >
                  <RichText text={m.content} />
                </div>
              ))}
              {loading && (
                <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-surface-2 px-4 py-3.5" aria-label="Assistant is typing">
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" />
                </div>
              )}
              {onlyGreeting && !loading && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-line px-3 py-1.5 text-left text-xs text-muted transition-colors hover:border-accent/50 hover:text-fg"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-end gap-2 border-t border-line p-3"
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                maxLength={1200}
                placeholder="Type your question… / প্রশ্ন লিখুন…"
                aria-label="Your message"
                className="max-h-28 min-h-[44px] flex-1 resize-none rounded-xl border border-line bg-ink px-3.5 py-3 text-sm text-fg placeholder:text-muted-2 focus:border-[var(--border-focus)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white transition-opacity disabled:opacity-40"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </form>
            <p className="px-4 pb-3 text-[11px] text-muted-2">
              AI can make mistakes. Prices and terms are confirmed in your written plan.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
