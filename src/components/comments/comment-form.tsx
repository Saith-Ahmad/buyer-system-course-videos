"use client";

import { MessageCircleQuestion, MessageSquare, Reply } from "lucide-react";
import { useActionState, useEffect, useRef, useState } from "react";
import { type CommentState, postComment } from "@/app/actions/comments";
import { cn } from "@/lib/utils";

export function CommentForm({
  videoId,
  path,
  parentId,
  onDone,
}: {
  videoId: string;
  path: string;
  parentId?: string;
  onDone?: () => void;
}) {
  const [state, action, pending] = useActionState<CommentState, FormData>(postComment, { ok: false });
  const [kind, setKind] = useState<"comment" | "question">("question");
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) {
      ref.current?.reset();
      onDone?.();
    }
  }, [state.nonce, state.ok, onDone]);

  return (
    <form ref={ref} action={action} className={cn(!parentId && "card p-4")}>
      <input type="hidden" name="videoId" value={videoId} />
      <input type="hidden" name="path" value={path} />
      <input type="hidden" name="kind" value={kind} />
      {parentId && <input type="hidden" name="parentId" value={parentId} />}

      {!parentId && (
        <div className="mb-3 inline-flex rounded-full border border-line bg-surface-2 p-1 text-sm">
          {(["question", "comment"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium capitalize transition",
                kind === k ? "bg-surface text-fg shadow-sm" : "text-muted",
              )}
            >
              {k === "question" ? <MessageCircleQuestion className="size-4" /> : <MessageSquare className="size-4" />}
              {k === "question" ? "Ask a question" : "Comment"}
            </button>
          ))}
        </div>
      )}

      <textarea
        name="body"
        required
        maxLength={2000}
        rows={parentId ? 2 : 3}
        placeholder={parentId ? "Write a reply…" : kind === "question" ? "What would you like to know about this lesson?" : "Share a thought…"}
        className="input resize-y"
      />
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-sm text-[var(--red-fg)]">{state.error}</p>
        <div className="flex gap-2">
          {onDone && (
            <button type="button" onClick={onDone} className="btn-ghost px-4 py-2">
              Cancel
            </button>
          )}
          <button disabled={pending} className="btn-primary px-4 py-2">
            {pending ? "Posting…" : parentId ? "Reply" : kind === "question" ? "Post question" : "Post comment"}
          </button>
        </div>
      </div>
    </form>
  );
}

export function ReplyToggle({ videoId, path, parentId }: { videoId: string; path: string; parentId: string }) {
  const [open, setOpen] = useState(false);
  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg"
      >
        <Reply className="size-4" /> Reply
      </button>
    );
  }
  return (
    <div className="mt-3">
      <CommentForm videoId={videoId} path={path} parentId={parentId} onDone={() => setOpen(false)} />
    </div>
  );
}
