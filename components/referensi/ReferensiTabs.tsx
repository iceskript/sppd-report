"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type TabKey = "anggaran" | "tujuan" | "pegawai";

const tabs: { id: TabKey; label: string }[] = [
  { id: "anggaran", label: "Data Anggaran (POK)" },
  { id: "tujuan", label: "Standar Biaya (Tujuan)" },
  { id: "pegawai", label: "Data Pegawai" },
];

type ReferensiTabsProps = {
  anggaranPanel: ReactNode;
  tujuanPanel: ReactNode;
  pegawaiPanel: ReactNode;
};

export default function ReferensiTabs({
  anggaranPanel,
  tujuanPanel,
  pegawaiPanel,
}: ReferensiTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("anggaran");
  const tabListRef = useRef<HTMLDivElement>(null);

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    let nextIndex: number | undefined;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    setActiveTab(nextTab.id);
    tabListRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      .item(nextIndex)
      .focus();
  }

  const activePanel = {
    anggaran: anggaranPanel,
    tujuan: tujuanPanel,
    pegawai: pegawaiPanel,
  }[activeTab];

  return (
    <section aria-labelledby="referensi-title" className="space-y-5">
      <header>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Data Referensi
        </p>
        <h1
          id="referensi-title"
          className="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-950"
        >
          Referensi Data
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Kelola anggaran, standar biaya perjalanan, dan data pegawai.
        </p>
      </header>

      <div className="overflow-x-auto border-b border-slate-200">
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Kategori referensi data"
          className="flex w-max min-w-full"
        >
          {tabs.map((tab, index) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`referensi-${tab.id}-tab`}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`flex-none whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary-blue ${
                  selected
                    ? "border-primary-blue text-slate-950"
                    : "border-transparent text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`referensi-${activeTab}-panel`}
        role="tabpanel"
        aria-labelledby={`referensi-${activeTab}-tab`}
      >
        {activePanel}
      </div>
    </section>
  );
}
