"use client";

import { useRouter } from "next/navigation";

type DashboardClientProps = {
  name: string;
  email: string;
};

export default function DashboardClient({ name, email }: DashboardClientProps) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <section className="section" style={{ backgroundColor: '#0f172a', color: '#e6eef8', padding: 24, borderRadius: 8 }}>
      <h2 style={{ margin: 0 }}>Welcome, {name}</h2>
      <p className="lead" style={{ color: '#cbd5e1' }}>Signed in with {email}. This is your private dashboard.</p>
      <div className="kpiGrid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 16 }}>
        <article className="card kpi" style={{ backgroundColor: '#071029', color: '#e6eef8', padding: 16, borderRadius: 6, boxShadow: '0 2px 8px rgba(3,7,18,0.6)' }}>
          <h3>Projects</h3>
          <p>3 active demos in your portfolio.</p>
        </article>
        <article className="card kpi" style={{ backgroundColor: '#071029', color: '#e6eef8', padding: 16, borderRadius: 6, boxShadow: '0 2px 8px rgba(3,7,18,0.6)' }}>
          <h3>Inquiries</h3>
          <p>5 recent client messages this month.</p>
        </article>
        <article className="card kpi" style={{ backgroundColor: '#071029', color: '#e6eef8', padding: 16, borderRadius: 6, boxShadow: '0 2px 8px rgba(3,7,18,0.6)' }}>
          <h3>Status</h3>
          <p>Authentication and database are running correctly.</p>
        </article>
      </div>
      <div className="ctaRow" style={{ marginTop: 18 }}>
        <button className="btnGhost" type="button" onClick={logout} style={{ backgroundColor: '#0b1220', color: '#e6eef8', border: '1px solid #1f2937', padding: '8px 14px', borderRadius: 6, cursor: 'pointer' }}>
          Logout
        </button>
      </div>
    </section>
  );
}
