export function SettingsPlaceholder({ title, description }: { title: string; description: string }) {
  return (
    <section className="surface-card settings-placeholder">
      <span className="eyebrow">Settings</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </section>
  );
}
