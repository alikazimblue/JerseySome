"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({ items }: { items: Array<{ title: string; content: React.ReactNode }> }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-black/10 border-y border-black/10">
      {items.map((item, index) => (
        <section key={item.title}>
          <button
            className="flex min-h-14 w-full items-center justify-between py-4 text-left text-sm font-semibold"
            aria-expanded={open === index}
            onClick={() => setOpen(open === index ? -1 : index)}
          >
            {item.title}
            <ChevronDown className={cn("h-5 w-5 transition", open === index && "rotate-180")} aria-hidden="true" />
          </button>
          {open === index ? <div className="pb-5 text-sm leading-7 text-charcoal">{item.content}</div> : null}
        </section>
      ))}
    </div>
  );
}
