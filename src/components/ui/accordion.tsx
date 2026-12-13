"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { FaChevronDown } from "react-icons/fa6";
const cn = (...classes: (string | undefined)[]) => classes.filter(Boolean).join(" ");

type AccordionRootCtx = { value: string | undefined; setValue: (value: string | undefined) => void };
const AccordionContext = createContext<AccordionRootCtx | null>(null);

type AccordionItemCtx = { value: string };
const AccordionItemContext = createContext<AccordionItemCtx | null>(null);

export function Accordion({
  children,
  defaultValue,
  className,

}: {
  children: ReactNode;
  defaultValue?: string;
  className?: string;
  type?: "single" | "multiple";
  collapsible?: boolean;
}) {
  const [value, setValue] = useState<string | undefined>(defaultValue);
  return (
    <AccordionContext.Provider value={{ value, setValue }}>
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({
  value,
  children,
  className,
}: {
  value: string;
  children: ReactNode;
  className?: string;
}) {
  const rootContext = useContext(AccordionContext);
  const isOpen = rootContext?.value === value;

  return (
    <AccordionItemContext.Provider value={{ value }}>
      <div
        data-state={isOpen ? "open" : "closed"}
        className={className}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

export function AccordionTrigger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const rootContext = useContext(AccordionContext);
  const itemContext = useContext(AccordionItemContext);
  
  const value = itemContext?.value;
  const isOpen = rootContext?.value === value;

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      className={cn(
        "flex w-full flex-1 items-center justify-between [:where(&)]:py-6! text-sm font-medium transition-all [&[data-state=open]>svg]:rotate-180",
        className
      )}
      data-state={isOpen ? "open" : "closed"}
      onClick={() => {
        if (isOpen) {
          rootContext?.setValue(undefined);
        } else {
          rootContext?.setValue(value);
        }
      }}
    >
      {children}
      <FaChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200" />
    </button>
  );
}

export function AccordionContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const rootContext = useContext(AccordionContext);
  const itemContext = useContext(AccordionItemContext);
  
  const value = itemContext?.value;
  const isOpen = rootContext?.value === value;

  return (
    <div
      data-state={isOpen ? "open" : "closed"}
      className="[:where(&)]:overflow-hidden! text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      style={{ display: isOpen ? "block" : "none" }}
    >
      <div className={cn("[:where(&)]:pb-6! [:where(&)]:pt-0!", className)}>{children}</div>
    </div>
  );
}
