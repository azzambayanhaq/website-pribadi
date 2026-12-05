"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getSupabaseClient } from "@/lib/supabase";
import { useT } from "@/components/LanguageProvider";

type Comment = { id: string; name: string; message: string; created_at: string };

export function Feedback() {
  const t = useT();
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    void supabase.from("feedback").select("id,name,message,created_at")
      .eq("approved", true).order("created_at", { ascending: false }).limit(20)
      .then(({ data }) => { if (data) setComments(data); });
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) { setStatus(t("Formulir belum tersambung. Silakan kirim kritik dan saran melalui WhatsApp.", "The form is not connected yet. Please send your feedback via WhatsApp.")); return; }
    setBusy(true); setStatus("");
    const { error } = await supabase.from("feedback").insert({ name: name.trim(), message: message.trim() });
    setBusy(false);
    if (error) { setStatus(t("Komentar belum berhasil dikirim. Coba lagi nanti.", "Your comment could not be submitted. Please try again later.")); return; }
    setName(""); setMessage(""); setStatus(t("Terima kasih! Komentar Anda akan tampil setelah ditinjau.", "Thank you! Your comment will appear after review."));
  }

  return <section aria-labelledby="feedback-title" className="rounded-2xl border border-line/70 bg-ink/50 p-5 sm:p-7">
    <h3 id="feedback-title" className="text-xl font-semibold text-fg">{t("Kritik dan Saran", "Feedback")}</h3>
    <p className="mt-2 text-sm text-muted">{t("Bagikan masukan tentang website ini. Nama atau inisial boleh digunakan; komentar akan ditinjau sebelum ditampilkan.", "Share your thoughts about this website. You may use a name or initials; comments are reviewed before they appear.")}</p>
    <form onSubmit={submit} className="mt-5 grid gap-3">
      <label className="grid gap-1.5 text-sm text-fg">{t("Nama atau inisial", "Name or initials")} <span className="text-xs text-muted">{t("Opsional", "Optional")}</span><input value={name} onChange={e=>setName(e.target.value)} maxLength={40} className="rounded-lg border border-line bg-surface/40 px-3 py-2.5 outline-none focus:border-accent" placeholder={t("Contoh: Budi atau B", "e.g. Alex or A")} /></label>
      <label className="grid gap-1.5 text-sm text-fg">{t("Komentar", "Comment")}<textarea required value={message} onChange={e=>setMessage(e.target.value)} maxLength={1000} rows={4} className="resize-y rounded-lg border border-line bg-surface/40 px-3 py-2.5 outline-none focus:border-accent" placeholder={t("Tulis kritik atau saran...", "Write your feedback...")} /></label>
      <div className="flex flex-wrap items-center gap-3"><button disabled={busy} className="rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-ink disabled:opacity-60">{busy ? t("Mengirim…", "Sending…") : t("Kirim untuk ditinjau", "Submit for review")}</button>{status && <p role="status" className="text-sm text-muted">{status}</p>}</div>
    </form>
    <div className="mt-8 border-t border-line/60 pt-6"><h4 className="font-semibold text-fg">{t("Komentar pengunjung", "Visitor comments")}</h4>{comments.length ? <ul className="mt-4 grid gap-3">{comments.map(comment=><li key={comment.id} className="rounded-xl border border-line/60 bg-surface/30 p-4"><p className="text-sm font-medium text-accent">{comment.name || t("Anonim", "Anonymous")}</p><p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted">{comment.message}</p></li>)}</ul> : <p className="mt-2 text-sm text-muted">{t("Belum ada komentar yang ditampilkan.", "No comments to display yet.")}</p>}</div>
  </section>;
}
