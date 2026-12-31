"use client";

import { useRef } from "react";
import type { NavItem } from "./site-header";

type MobileMenuProps = {
  items: NavItem[];
  text: { sections: string; menu: string; close: string };
};

const buttonClass =
  "min-h-11 border border-control px-4 text-sm font-semibold transition-colors duration-200 hover:text-trace";

export function MobileMenu({ items, text }: MobileMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className={buttonClass}
      >
        {text.menu}
      </button>
      <dialog
        ref={dialog}
        aria-label={text.sections}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-background text-foreground"
      >
        <div className="flex justify-end px-5 py-5 sm:px-8">
          <button type="button" onClick={close} className={buttonClass}>
            {text.close}
          </button>
        </div>
        <nav aria-label={text.sections} className="px-5 sm:px-8">
          <ul>
            {items.map((item) => (
              <li key={item.href} className="border-t border-divider">
                <a
                  href={item.href}
                  onClick={close}
                  className="block py-4 text-title font-semibold hover:text-trace"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
