export default function HowToPage() {
  return (
    <section className="page-stack page-stack-narrow">
      <span className="eyebrow">How To</span>
      <h1>Using the restructured app.</h1>
      <div className="surface-grid">
        <article className="surface-card"><h2>1. Choose a portal</h2><p>Use the sign-in screen to enter either the client or sales environment.</p></article>
        <article className="surface-card"><h2>2. Complete OIDC login</h2><p>The shared callback route resolves the selected portal and completes the authorization flow.</p></article>
        <article className="surface-card"><h2>3. Work from the sidebar</h2><p>Once signed in, the sidebar groups the core workspace pages into a consistent navigation model.</p></article>
      </div>
    </section>
  );
}
