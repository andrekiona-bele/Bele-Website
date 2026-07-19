import { useState } from "react";
import { useAppSelector } from "../redux/hooks";

export default function ProfileEditPage() {
  const profile = useAppSelector((state) => state.user.profile);
  const [fullName, setFullName] = useState(profile?.fullName ?? "");

  return (
    <section className="page-stack page-stack-narrow">
      <div className="page-hero-card"><span className="eyebrow">Edit profile</span><h2>Prepare your editable account surface.</h2></div>
      <div className="surface-card">
        <label className="field-label">Full name</label>
        <input className="text-input" value={fullName} onChange={(event) => setFullName(event.target.value)} />
        <p className="status-copy">This is a UI placeholder for the future profile update mutation.</p>
      </div>
    </section>
  );
}
