"use client";

import { useActionState, useEffect, useRef } from "react";
import { createModule, type FormState, updateModule } from "@/app/actions/admin";
import type { Accent, Module } from "@/lib/db/schema";
import { cn } from "@/lib/utils";

const accents: Accent[] = ["blue", "violet", "green", "amber", "teal", "slate", "red"];

export function ModuleForm({ module, nextPosition = 0 }: { module?: Module; nextPosition?: number }) {
  const [state, action, pending] = useActionState<FormState, FormData>(module ? updateModule : createModule, {
    ok: false,
  });
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && !module) ref.current?.reset();
  }, [state, module]);

  return (
    <form ref={ref} action={action} className="grid gap-4">
      {module && <input type="hidden" name="id" value={module.id} />}
      <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
        <div>
          <label className="label" htmlFor="title">Title</label>
          <input id="title" name="title" required defaultValue={module?.title} placeholder="Getting in touch" className="input" />
        </div>
        <div>
          <label className="label" htmlFor="position">Order</label>
          <input id="position" name="position" type="number" min={0} defaultValue={module?.position ?? nextPosition} className="input" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="eyebrow">Small label</label>
        <input id="eyebrow" name="eyebrow" defaultValue={module?.eyebrow} placeholder="Stages 1 to 3" className="input" />
      </div>
      <div>
        <label className="label" htmlFor="description">Description</label>
        <textarea id="description" name="description" rows={3} defaultValue={module?.description} className="input" />
      </div>
      <fieldset>
        <legend className="label">Color</legend>
        <div className="flex flex-wrap gap-2">
          {accents.map((a) => (
            <label key={a} className={cn(`accent-${a}`, "cursor-pointer")}>
              <input type="radio" name="accent" value={a} defaultChecked={(module?.accent ?? "blue") === a} className="peer sr-only" />
              <span className="pill capitalize peer-checked:ring-2 peer-checked:ring-[var(--a-fg)]">
                <span className="size-2.5 rounded-full bg-a" />
                {a}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex items-center gap-3">
        <button disabled={pending} className="btn-primary">
          {pending ? "Saving…" : module ? "Save module" : "Add module"}
        </button>
        {state.error && <p className="text-sm text-[var(--red-fg)]">{state.error}</p>}
        {state.ok && !module && <p className="text-sm text-[var(--green-fg)]">Module added.</p>}
      </div>
    </form>
  );
}
