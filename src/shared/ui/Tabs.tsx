'use client';

import { useId, useRef, useState, type FC, type KeyboardEvent, type ReactNode } from 'react';
import pillStyles from './pillTabs.module.css';
import styles from './Tabs.module.css';

type TabItem = { id: string; label: string; content: ReactNode };

type TabsProps = {
  label: string;
  items: TabItem[];
  heading?: ReactNode;
};

const ARROW_STEPS: Partial<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };

export const Tabs: FC<TabsProps> = ({ label, items, heading }) => {
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleKeyDown = (event: KeyboardEvent) => {
    const step = ARROW_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const nextIndex = (activeIndex + step + items.length) % items.length;
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div>
      <div className={styles.header}>
        {heading}
        <div role="tablist" aria-label={label} className={pillStyles.tabs} onKeyDown={handleKeyDown}>
          {items.map((item, index) => (
            <button
              key={item.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-controls={`${baseId}-panel-${item.id}`}
              aria-selected={index === activeIndex}
              tabIndex={index === activeIndex ? 0 : -1}
              className={pillStyles.tab}
              onClick={() => setActiveIndex(index)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-panel-${item.id}`}
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={index !== activeIndex}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
};
