export default function MyMeetupsPage() {
  return (
    <section className="page-stack">
      <div className="page-hero-card"><span className="eyebrow">My Meetups</span><h2>Scheduled follow-ups and working sessions.</h2></div>
      <div className="surface-card">
        <ul className="clean-list">
          <li>Upcoming sessions you've booked will surface here, synced with the account they belong to.</li>
          <li>Reschedule or cancel requests route back to the same account thread automatically.</li>
          <li>Past sessions stay attached to their account for continuity between check-ins.</li>
        </ul>
      </div>
    </section>
  );
}
