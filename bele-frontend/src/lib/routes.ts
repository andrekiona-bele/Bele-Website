import type { NavigationItem, PortalRole } from "./profile-types";

export const appRoutes: NavigationItem[] = [
  { path: "/app", label: "Overview", description: "Control room for your active workspace.", requiresAuth: true },
  { path: "/app/client", label: "Client Board", description: "Projects, support, billing, and documents.", requiresAuth: true, roles: ["client"] },
  { path: "/app/sales", label: "Sales Board", description: "Pipeline, leads, proposals, and follow-ups.", requiresAuth: true, roles: ["sales"] },
  { path: "/app/partner", label: "Partner Board", description: "Referrals, shared deals, resources, and payouts.", requiresAuth: true, roles: ["partner"] },
  { path: "/app/admin", label: "Admin Board", description: "Users, organizations, platform operations, and reporting.", requiresAuth: true, roles: ["admin"] },
  { path: "/app/connections", label: "Connections", description: "Partner, client, and team relationships.", requiresAuth: true, roles: ["client", "sales", "partner", "admin"] },
  { path: "/app/events", label: "Events", description: "Sessions, demos, and field activity.", requiresAuth: true, roles: ["client", "sales", "partner", "admin"] },
  { path: "/app/messages", label: "Messages", description: "Conversation stream and handoff notes.", requiresAuth: true, roles: ["client", "sales", "partner", "admin"] },
  { path: "/app/my-meetups", label: "Meetups", description: "Scheduled follow-ups and working sessions.", requiresAuth: true, roles: ["client", "sales", "partner", "admin"] },
  { path: "/app/notifications", label: "Notifications", description: "Platform alerts and task prompts.", requiresAuth: true, roles: ["client", "sales", "partner", "admin"] },
  { path: "/app/payment-subscription", label: "Subscription", description: "Billing posture and product access.", requiresAuth: true, roles: ["client", "admin"] },
  { path: "/app/profile", label: "Profile", description: "Identity and account posture.", requiresAuth: true, roles: ["client", "sales", "partner", "admin"] },
  { path: "/app/profile-edit", label: "Edit Profile", description: "Update public and internal profile details.", requiresAuth: true, roles: ["client", "sales", "partner", "admin"] },
  { path: "/app/saved-venues", label: "Saved Spaces", description: "Pinned client sites, branches, and delivery spaces.", requiresAuth: true, roles: ["client", "sales", "partner", "admin"] },
  { path: "/app/settings", label: "Settings", description: "Workspace preferences and security controls.", requiresAuth: true, roles: ["client", "sales", "partner", "admin"] },
];

export function getAppRoutesForRole(role: PortalRole): NavigationItem[] {
  return appRoutes.filter((route) => !route.roles || route.roles.includes(role) || role === "admin");
}
