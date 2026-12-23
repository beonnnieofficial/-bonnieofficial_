"use client";

import { useState } from "react";

type Tab = { id: string; label: string; content: React.ReactNode };

export function ProfileInfoTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);

  return (
    <div className="profile-info-panel">
      <div className="profile-info-tabs" role="tablist" aria-label="Profile details">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`profile-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={tab.id === active}
            aria-controls={`profile-info-${tab.id}`}
            className={tab.id === active ? "profile-info-tab active" : "profile-info-tab"}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* ทุกแผงซ้อนในช่องเดียวกัน ความสูงจึงไม่กระโดดตอนสลับแท็บ */}
      <div className="profile-info-stack">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            id={`profile-info-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`profile-tab-${tab.id}`}
            className={tab.id === active ? "profile-info-content active" : "profile-info-content"}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}
