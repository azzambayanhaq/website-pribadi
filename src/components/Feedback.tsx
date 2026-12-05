"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getSupabaseClient } from "@/lib/supabase";
import { content } from "@/data/content";
import { useT } from "@/components/LanguageProvider";

const copy = content.feedback;

type Comment = { id: string; name: string; message: string; created_at: string };

export function Feedback({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const t = useT();
  const FeedbackHeading = headingLevel === 2 ? "h2" : "h3";
  const CommentsHeading = headingLevel === 2 ? "h3" : "h4";
  const sectionRef = useRef<HTMLElement>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  // Di beranda desktop section kontak disembunyikan dengan CSS. Jangan ambil
  // komentar sebelum section benar-benar terlihat agar tidak ada request
  // Supabase yang sia-sia saat halaman dibuka.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    let stopped = false;

    const load = () => {
      const supabase = getSupabaseClient();
      if (!supabase) return;
      void supabase.from("feedback").select("id,name,message,created_at")
        .eq("approved", true).order("created_at", { ascending: false }).limit(20)
        .then(({ data }) => { if (!stopped && data) setComments(data); });
    };

    if (typeof IntersectionObserver === "undefined") {
      load();
      return () => { stopped = true; };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);

    return () => {
      stopped = true;
      observer.disconnect();
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) { setStatus(t(...copy.notConnected)); return; }
    setBusy(true); setStatus("");
    const { error } = await supabase.from("feedback").insert({ name: name.trim(), message: message.trim() });
    setBusy(false);
    if (error) { setStatus(t(...copy.submitError)); return; }
    setName(""); setMessage(""); setStatus(t(...copy.submitted));
  }

  return <section ref={sectionRef} aria-labelledby="feedback-title" className="rounded-2xl border border-line/70 bg-ink/50 p-5 sm:p-7">
    <FeedbackHeading id="feedback-title" className="text-xl font-semibold text-fg">{t(...copy.title)}</FeedbackHeading>
    <p className="mt-2 text-sm text-muted">{t(...copy.description)}</p>
    <form onSubmit={submit} className="mt-5 grid gap-3">
      <label className="grid gap-1.5 text-sm text-fg">{t(...copy.nameLabel)} <span className="text-xs text-muted">{t(...copy.optional)}</span><input value={name} onChange={e=>setName(e.target.value)} maxLength={40} className="rounded-lg border border-line bg-surface/40 px-3 py-2.5 outline-none focus:border-accent" placeholder={t(...copy.namePlaceholder)} /></label>
      <label className="grid gap-1.5 text-sm text-fg">{t(...copy.commentLabel)}<textarea required value={message} onChange={e=>setMessage(e.target.value)} maxLength={1000} rows={4} className="resize-y rounded-lg border border-line bg-surface/40 px-3 py-2.5 outline-none focus:border-accent" placeholder={t(...copy.commentPlaceholder)} /></label>
      <div className="flex flex-wrap items-center gap-3"><button disabled={busy} className="rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-ink disabled:opacity-60">{busy ? t(...copy.sending) : t(...copy.submit)}</button>{status && <p role="status" className="text-sm text-muted">{status}</p>}</div>
    </form>
    <div className="mt-8 border-t border-line/60 pt-6"><CommentsHeading className="font-semibold text-fg">{t(...copy.visitorComments)}</CommentsHeading>{comments.length ? <ul className="mt-4 grid gap-3">{comments.map(comment=><li key={comment.id} className="rounded-xl border border-line/60 bg-surface/30 p-4"><p className="text-sm font-medium text-accent">{comment.name || t(...copy.anonymous)}</p><p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted">{comment.message}</p></li>)}</ul> : <p className="mt-2 text-sm text-muted">{t(...copy.noComments)}</p>}</div>
  </section>;
}
