import { Link } from "react-router-dom";
import { getAppRoutesForRole } from "../lib/routes";
import { portalLabels, roleFromUserType, type PortalRole } from "../lib/profile-types";
import { useAppSelector } from "../redux/hooks";

type Metric = { label: string; value: string; tone?: "good" | "warn" };
type BoardAction = { label: string; copy: string; path: string };
type BoardLane = { title: string; items: string[] };

type BoardDefinition = {
  kicker: string;
  title: string;
  summary: string;
  metrics: Metric[];
  actions: BoardAction[];
  lanes: BoardLane[];
};

const boardDefinitions: Record<PortalRole, BoardDefinition> = {
  client: {
    kicker: "Client command center",
    title: "Track every active service, project, and account commitment.",
    summary: "Clients get one board for support requests, project progress, billing posture, saved sites, documents, and direct conversations with Bele teams.",
    metrics: [
      { label: "Open requests", value: "0", tone: "good" },
      { label: "Active projects", value: "0" },
      { label: "Billing status", value: "Ready" },
    ],
    actions: [
      { label: "Request support", copy: "Open an issue for cloud, software, infrastructure, or managed service help.", path: "/support" },
      { label: "View subscription", copy: "Check billing, package access, and account posture.", path: "/app/payment-subscription" },
      { label: "Update profile", copy: "Keep your organization and contact details current.", path: "/app/profile-edit" },
    ],
    lanes: [
      { title: "Service delivery", items: ["Support requests", "Project milestones", "Site visits"] },
      { title: "Account", items: ["Documents", "Subscription", "Notifications"] },
      { title: "Communication", items: ["Messages", "Meetups", "Connections"] },
    ],
  },
  sales: {
    kicker: "Sales execution board",
    title: "Move prospects from first contact to signed opportunity.",
    summary: "Sales users get a practical board for leads, follow-ups, consultations, proposals, handoffs, and performance tracking.",
    metrics: [
      { label: "New leads", value: "0" },
      { label: "Follow-ups due", value: "0", tone: "warn" },
      { label: "Proposal value", value: "BWP 0" },
    ],
    actions: [
      { label: "Log a lead", copy: "Capture a new prospect and link them to the right service line.", path: "/app/connections" },
      { label: "Schedule follow-up", copy: "Book the next client conversation or technical demo.", path: "/app/my-meetups" },
      { label: "Review messages", copy: "Pick up handoff notes and client questions.", path: "/app/messages" },
    ],
    lanes: [
      { title: "Pipeline", items: ["Prospects", "Qualified opportunities", "Proposals"] },
      { title: "Activity", items: ["Calls", "Meetings", "Demos"] },
      { title: "Performance", items: ["Won deals", "Commission", "Conversion"] },
    ],
  },
  partner: {
    kicker: "Partner growth board",
    title: "Give partners a clear path from referral to delivery value.",
    summary: "Partners get a dedicated workspace for referrals, shared opportunities, resources, technical support, and commercial visibility.",
    metrics: [
      { label: "Active referrals", value: "0" },
      { label: "Shared deals", value: "0" },
      { label: "Payout status", value: "Ready" },
    ],
    actions: [
      { label: "Submit referral", copy: "Register a qualified opportunity for Bele review.", path: "/app/connections" },
      { label: "Open partner support", copy: "Ask for technical, commercial, or proposal support.", path: "/support" },
      { label: "Check resources", copy: "Find enablement content and joint delivery notes.", path: "/app/saved-venues" },
    ],
    lanes: [
      { title: "Referrals", items: ["New", "Accepted", "Converted"] },
      { title: "Enablement", items: ["Documents", "Playbooks", "Training"] },
      { title: "Commercials", items: ["Payouts", "Deal share", "Status"] },
    ],
  },
  admin: {
    kicker: "Platform control room",
    title: "Operate users, partners, sales motion, and service delivery from one place.",
    summary: "Admins get the cross-functional view: identity, organizations, partner approvals, sales pipeline, content, subscriptions, and platform health.",
    metrics: [
      { label: "Users", value: "0" },
      { label: "Organizations", value: "0" },
      { label: "System state", value: "Online", tone: "good" },
    ],
    actions: [
      { label: "Manage users", copy: "Review client, sales, partner, and admin access.", path: "/app/connections" },
      { label: "Review pipeline", copy: "Audit sales and partner opportunity movement.", path: "/app/sales" },
      { label: "Platform settings", copy: "Control workspace preferences and security posture.", path: "/app/settings" },
    ],
    lanes: [
      { title: "Identity", items: ["Users", "Roles", "Organizations"] },
      { title: "Operations", items: ["Requests", "Projects", "Subscriptions"] },
      { title: "Growth", items: ["Sales", "Partners", "Academy"] },
    ],
  },
};

const quickLinkPaths = ["/app/connections", "/app/events", "/app/messages", "/app/my-meetups", "/app/notifications"];

function WorkspaceDashboard({ role }: { role?: PortalRole }) {
  const profile = useAppSelector((state) => state.user.profile);
  const portal = useAppSelector((state) => state.user.portal);
  const activeRole = role ?? (profile ? roleFromUserType(profile.userType) : portal);
  const board = boardDefinitions[activeRole];
  const quickLinks = getAppRoutesForRole(activeRole).filter((route) => quickLinkPaths.includes(route.path));
  const firstName = profile?.fullName?.split(" ")[0];

  return (
    <section className="page-stack workspace-board">
      <div className="page-hero-card workspace-hero-card">
        <span className="eyebrow">{board.kicker}</span>
        <h2>{firstName ? `${firstName}, ${board.title}` : board.title}</h2>
        <p>{board.summary}</p>
      </div>

      {profile && !profile.emailVerified ? (
        <div className="surface-card notice-card">
          <h3>Verify your email</h3>
          <p>We sent a verification link to {profile.email}. Verify your address to unlock full account access.</p>
        </div>
      ) : null}

      <div className="dashboard-metrics-grid">
        {board.metrics.map((metric) => (
          <article key={metric.label} className={`dashboard-metric-card${metric.tone ? ` is-${metric.tone}` : ""}`}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </article>
        ))}
      </div>

      <div className="board-action-grid">
        {board.actions.map((action) => (
          <Link key={action.label} to={action.path} className="board-action-card">
            <span>{portalLabels[activeRole]}</span>
            <h3>{action.label}</h3>
            <p>{action.copy}</p>
          </Link>
        ))}
      </div>

      <div className="board-lane-grid">
        {board.lanes.map((lane) => (
          <article key={lane.title} className="board-lane-card">
            <h3>{lane.title}</h3>
            <ul>
              {lane.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <div className="surface-grid">
        {quickLinks.map((route) => (
          <Link key={route.path} to={route.path} className="surface-card">
            <h3>{route.label}</h3>
            <p>{route.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ClientDashboardPage() {
  return <WorkspaceDashboard role="client" />;
}

export function SalesDashboardPage() {
  return <WorkspaceDashboard role="sales" />;
}

export function PartnerDashboardPage() {
  return <WorkspaceDashboard role="partner" />;
}

export function AdminDashboardPage() {
  return <WorkspaceDashboard role="admin" />;
}

export default function DashboardPage() {
  return <WorkspaceDashboard />;
}
