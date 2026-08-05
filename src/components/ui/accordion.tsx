"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
type Ctx = { value: string | undefined; setValue: (value: string | undefined) => void };
const AccordionContext = createContext<Ctx | null>(null);
export function Accordion({
  children,
  defaultValue,
}: {
  children: ReactNode;
  defaultValue?: string;
}) {
  const [value, setValue] = useState<string | undefined>(defaultValue);
  return (
    <AccordionContext.Provider value={{ value, setValue }}>
      <div>{children}</div>
    </AccordionContext.Provider>
  );
}
export function AccordionItem({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  return (
    <div
      data-state={
        useContext(AccordionContext)?.value === value ? "open" : "closed"
      }
      className="home-faq-item"
    >
      {children}
    </div>
  );
}
export function AccordionTrigger({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  const context = useContext(AccordionContext);
  const open = context?.value === value;
  return (
    <button
      type="button"
      aria-expanded={open}
      className="home-faq-trigger"
      onClick={() => context?.setValue(open ? undefined : value)}
    >
      {children}
      <span aria-hidden="true">{open ? "−" : "+"}</span>
    </button>
  );
}
export function AccordionContent({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  const open = useContext(AccordionContext)?.value === value;
  return (
    <div
      aria-hidden={!open}
      className={`home-faq-content ${open ? "is-open" : ""}`}
    >
      {children}
    </div>
  );
}
