import { Show, SignInButton } from "@clerk/nextjs";
import { MessageCircleQuestion, ShieldCheck, Trash2 } from "lucide-react";
import { deleteComment } from "@/app/actions/comments";
import { getViewer } from "@/lib/auth";
import type { Comment } from "@/lib/db/schema";
import { listVideoComments } from "@/lib/queries";
import { cn, timeAgo } from "@/lib/utils";
import { CommentForm, ReplyToggle } from "./comment-form";

export async function Comments({ videoId, path }: { videoId: string; path: string }) {
  const [all, viewer] = await Promise.all([listVideoComments(videoId), getViewer()]);
  const roots = all.filter((c) => !c.parentId).reverse();
  const replies = (id: string) => all.filter((c) => c.parentId === id);
  const questions = roots.filter((c) => c.kind === "question").length;

  return (
    <section className="mt-12" id="discussion">
      <h2 className="text-xl font-extrabold">
        Discussion <span className="text-base font-semibold text-muted">· {all.length}</span>
      </h2>
      <p className="mt-1 text-sm text-muted">
        {questions > 0 ? `${questions} question${questions > 1 ? "s" : ""} asked. ` : ""}
        Stuck on something in this lesson? Ask it here.
      </p>

      <div className="mt-5">
        <Show
          when="signed-in"
          fallback={
            <div className="card flex flex-col items-start gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted">Sign in to comment or ask a question. Watching stays free.</p>
              <SignInButton mode="modal">
                <button className="btn-primary px-4 py-2">Sign in to join</button>
              </SignInButton>
            </div>
          }
        >
          <CommentForm videoId={videoId} path={path} />
        </Show>
      </div>

      <ul className="mt-6 grid gap-4">
        {roots.length === 0 && <li className="text-sm text-muted">No comments yet. Be the first.</li>}
        {roots.map((c) => (
          <li key={c.id} className="card p-5">
            <CommentItem c={c} path={path} canDelete={!!viewer && (viewer.isAdmin || viewer.id === c.userId)} />
            <div className="mt-3 grid gap-3 border-l-2 border-line pl-4 empty:hidden">
              {replies(c.id).map((r) => (
                <CommentItem key={r.id} c={r} path={path} canDelete={!!viewer && (viewer.isAdmin || viewer.id === r.userId)} />
              ))}
            </div>
            {viewer && <ReplyToggle videoId={videoId} path={path} parentId={c.id} />}
          </li>
        ))}
      </ul>
    </section>
  );
}

function CommentItem({ c, path, canDelete }: { c: Comment; path: string; canDelete: boolean }) {
  return (
    <div className="flex gap-3">
      {c.authorImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={c.authorImage} alt="" className="size-9 shrink-0 rounded-full object-cover" />
      ) : (
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-2 text-sm font-bold">
          {c.authorName.slice(0, 1).toUpperCase()}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold">{c.authorName}</span>
          {c.authorIsAdmin && (
            <span className="accent-green inline-flex items-center gap-1 rounded-full bg-a-bg px-2 py-0.5 text-[11px] font-bold text-a">
              <ShieldCheck className="size-3" /> Instructor
            </span>
          )}
          {c.kind === "question" && (
            <span className="accent-violet inline-flex items-center gap-1 rounded-full bg-a-bg px-2 py-0.5 text-[11px] font-bold text-a">
              <MessageCircleQuestion className="size-3" /> Question
            </span>
          )}
          <span className="text-xs text-muted">{timeAgo(c.createdAt)}</span>
          {canDelete && (
            <form action={deleteComment} className="ml-auto">
              <input type="hidden" name="id" value={c.id} />
              <input type="hidden" name="path" value={path} />
              <button aria-label="Delete comment" className={cn("rounded p-1 text-muted hover:text-[var(--red-fg)]")}>
                <Trash2 className="size-3.5" />
              </button>
            </form>
          )}
        </div>
        <p className="mt-1 whitespace-pre-line text-[15px] leading-relaxed">{c.body}</p>
      </div>
    </div>
  );
}
