import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function Tabs({
  tabs: propTabs,
  containerClassName,
  activeTabClassName,
  tabClassName,
  contentClassName,
  onTabChange,
}) {
  const [active, setActive] = useState(propTabs[0]);

  const handleTabClick = (tab, idx) => {
    setActive(tab);
    onTabChange?.(idx);
  };

  return (
    <>
      <div
        className={cn(
          "flex flex-row items-center justify-start relative overflow-auto no-visible-scrollbar max-w-full w-full",
          containerClassName
        )}
      >
        {propTabs.map((tab, idx) => (
          <button
            key={tab.value}
            onClick={() => handleTabClick(tab, idx)}
            className={cn(
              "relative px-4 py-2.5 text-sm font-medium transition-colors",
              tabClassName
            )}
          >
            {active.value === tab.value && (
              <motion.div
                layoutId="active-tab-pill"
                transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                className={cn(
                  "absolute inset-0",
                  activeTabClassName
                )}
              />
            )}
            <span
              className={cn(
                "relative block",
                active.value === tab.value ? "text-ct-maroon" : "text-ct-gray-400 hover:text-ct-gray-600"
              )}
            >
              {tab.title}
            </span>
          </button>
        ))}
      </div>
      <div className={cn("mt-4", contentClassName)}>
        {propTabs.map((tab) => (
          <div
            key={tab.value}
            className={active.value === tab.value ? "block" : "hidden"}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </>
  );
}
