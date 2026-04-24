"use client";

import { useEffect, useState } from "react";
import { FileUp, Plus } from "lucide-react";
import { Button, LoadingState, PageHeader, SectionCard, TagBadge } from "@/components/common/ui";
import { listNotes, uploadNote } from "@/lib/api";
import type { UploadedNote } from "@/lib/types";

export default function NotesPage() {
  const [notes, setNotes] = useState<UploadedNote[] | null>(null);

  useEffect(() => {
    listNotes().then(setNotes);
  }, []);

  async function addNote() {
    const note = await uploadNote({ originalFilename: `资料-${Date.now()}.png`, fileType: "image/png" });
    setNotes((prev) => [...(prev ?? []), note]);
  }

  if (!notes) return <LoadingState />;

  return (
    <>
      <PageHeader title="笔记 / 资料库" description="集中管理讲义、课堂截图、PDF 和题目资料" actions={<Button onClick={addNote}><Plus className="h-4 w-4" />上传资料</Button>} />
      <SectionCard title="已上传资料" action={<Button variant="secondary" onClick={addNote}><FileUp className="h-4 w-4" />上传入口</Button>}>
        <div className="grid gap-3">
          {notes.map((note) => (
            <div key={note._id} className="grid grid-cols-[56px,1fr,120px,160px,100px] items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-brand-600"><FileUp className="h-5 w-5" /></div>
              <div><p className="font-bold text-ink-900">{note.originalFilename}</p><p className="text-sm text-ink-500">关联复盘：{note.dailyReviewId ?? "未关联"}</p></div>
              <TagBadge tone="blue">{note.fileType.includes("pdf") ? "PDF" : "图片"}</TagBadge>
              <span className="text-sm text-ink-500">{note.createdAt.slice(0, 10)}</span>
              <TagBadge tone={note.processingStatus === "completed" ? "green" : "orange"}>{note.processingStatus}</TagBadge>
            </div>
          ))}
        </div>
      </SectionCard>
    </>
  );
}
