import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import {
  REGISTER_CLIENT_MUTATION,
  type RegisterClientResult,
  type RegisterClientVariables,
} from "../lib/apolloClient";

export default function SignUpPage() {
  const [form, setForm] = useState<RegisterClientVariables>({ fullName: "", companyName: "", email: "", password: "" });
  const [registerClient, { data, loading }] = useMutation<RegisterClientResult, RegisterClientVariables>(REGISTER_CLIENT_MUTATION);

  return (
    <section className="auth-page-shell">
      <form
        className="surface-card auth-choice-card"
        onSubmit={(event) => {
          event.preventDefault();
          void registerClient({ variables: form });
        }}
      >
        <span className="eyebrow">Create account</span>
        <h1>Register a client workspace.</h1>
        <div className="form-grid">
          <input placeholder="Full name" value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} />
          <input placeholder="Company name" value={form.companyName} onChange={(event) => setForm({ ...form, companyName: event.target.value })} />
          <input placeholder="Email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          <input placeholder="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
        </div>
        <button className="button-primary" type="submit" disabled={loading}>{loading ? "Submitting..." : "Create account"}</button>
        {data?.registerClient?.errors?.length ? <p className="status-copy">{data.registerClient.errors.join(" ")}</p> : null}
      </form>
    </section>
  );
}
