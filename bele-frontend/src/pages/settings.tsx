import { useState } from "react";
import { SettingsNavLink } from "../components/SettingsNavLink";
import { SettingsPlaceholder } from "../components/SettingsPlaceholder";

export default function SettingsPage() {
  const [tab, setTab] = useState<"profile" | "security" | "notifications">("profile");

  return (
    <section className="page-stack">
      <div className="page-hero-card"><span className="eyebrow">Settings</span><h2>Workspace preferences and guardrails.</h2></div>
      <div className="settings-layout">
        <div className="settings-nav">
          <SettingsNavLink label="Profile" active={tab === "profile"} onClick={() => setTab("profile")} />
          <SettingsNavLink label="Security" active={tab === "security"} onClick={() => setTab("security")} />
          <SettingsNavLink label="Notifications" active={tab === "notifications"} onClick={() => setTab("notifications")} />
        </div>
        <div>
          {tab === "profile" ? <SettingsPlaceholder title="Profile controls" description="Move editable identity, organization metadata, and role overlays here." /> : null}
          {tab === "security" ? <SettingsPlaceholder title="Security posture" description="Password controls, session handling, and verification settings belong in this slot." /> : null}
          {tab === "notifications" ? <SettingsPlaceholder title="Notification rules" description="Delivery preferences for alerts, product updates, and account activity." /> : null}
        </div>
      </div>
    </section>
  );
}
