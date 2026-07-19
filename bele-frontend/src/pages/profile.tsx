import { useAppSelector } from "../redux/hooks";

export default function ProfilePage() {
  const profile = useAppSelector((state) => state.user.profile);

  return (
    <section className="page-stack">
      <div className="page-hero-card"><span className="eyebrow">Profile</span><h2>{profile?.fullName ?? "Portal identity"}</h2></div>
      <div className="surface-grid">
        <article className="surface-card"><h3>Email</h3><p>{profile?.email ?? "Awaiting profile sync"}</p></article>
        <article className="surface-card"><h3>User type</h3><p>{profile?.userType ?? "Unknown"}</p></article>
        <article className="surface-card"><h3>Verification</h3><p>{profile?.emailVerified ? "Verified" : "Pending verification"}</p></article>
      </div>
    </section>
  );
}
