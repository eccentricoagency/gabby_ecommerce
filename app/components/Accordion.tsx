"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export type AccordionItem = {
  title: string;
  content: React.ReactNode;
};

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mt-10 border-t-2 border-dashed border-[#17150f]/15">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.title} className="border-b-2 border-dashed border-[#17150f]/15">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-bold text-[#17150f]"
            >
              {item.title}
              <FiChevronDown
                aria-hidden
                className={`shrink-0 transition-transform duration-300 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className="prose-shop pb-5 text-[14.5px] leading-relaxed text-[#4a463c]">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
