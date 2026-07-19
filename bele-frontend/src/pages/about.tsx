export default function AboutPage() {
  return (
    <section className="page-stack page-stack-narrow">
      <span className="eyebrow">About</span>
      <h1>Why the app was split from the marketing site.</h1>
      <p>
        The old frontend mixed public storytelling and portal workflow concerns in one Next.js structure. The new split gives
        the Django backend ownership of the marketing surface while this Vite app stays focused on authenticated product use.
      </p>
      <div className="surface-card">
        <h2>What changed</h2>
        <p>
          Routing, auth, state, and page composition now follow a portal-first structure, with shared navigation and a more
          deliberate operating dashboard aesthetic.
        </p>
      </div>
    </section>
  );
}
