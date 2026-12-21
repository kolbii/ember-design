import { createContext, useContext, useId, useState, type ReactNode } from 'react';
import { ChevronDownIcon, cx } from '../utils/cx';

interface AccordionCtx {
  single: boolean;
  openId: string | null;
  setOpenId: (id: string | null) => void;
}

const AccordionContext = createContext<AccordionCtx | null>(null);

export interface AccordionProps {
  boxed?: boolean;
  /** Only allow one panel open at a time. Default: true */
  single?: boolean;
  defaultOpenId?: string | null;
  className?: string;
  children: ReactNode;
}

export function Accordion({ boxed = false, single = true, defaultOpenId = null, className, children }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  return (
    <AccordionContext.Provider value={{ single, openId, setOpenId }}>
      <div className={cx('eb-accordion', boxed && 'eb-accordion--boxed', className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

export interface CollapseProps {
  id?: string;
  title: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: ReactNode;
}

export function Collapse({
  id,
  title,
  defaultOpen = false,
  open,
  onOpenChange,
  className,
  children,
}: CollapseProps) {
  const autoId = useId();
  const itemId = id ?? autoId;
  const ctx = useContext(AccordionContext);
  const [localOpen, setLocalOpen] = useState(defaultOpen);

  const isControlled = open !== undefined;
  const isAccordionSingle = ctx?.single === true && !isControlled;
  const isOpen = isControlled ? open : isAccordionSingle ? ctx.openId === itemId : localOpen;

  const toggle = () => {
    const next = !isOpen;
    if (isAccordionSingle) {
      ctx.setOpenId(next ? itemId : null);
    } else if (!isControlled) {
      setLocalOpen(next);
    }
    onOpenChange?.(next);
  };

  return (
    <div className={cx('eb-collapse', isOpen && 'is-open', className)}>
      <button type="button" className="eb-collapse__trigger" aria-expanded={isOpen} onClick={toggle}>
        <span>{title}</span>
        <ChevronDownIcon className="eb-collapse__chev" />
      </button>
      <div className="eb-collapse__panel">
        <div className="eb-collapse__inner">
          <div className="eb-collapse__content">{children}</div>
        </div>
      </div>
    </div>
  );
}
