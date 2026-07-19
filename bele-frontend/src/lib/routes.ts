import type { NavigationItem } from "./profile-types";

export const appRoutes: NavigationItem[] = [
  { path: "/app", label: "Dashboard", description: "Control room for your portal workspace.", requiresAuth: true },
  { path: "/app/connections", label: "Connections", description: "Partner, client, and team relationships.", requiresAuth: true },
  { path: "/app/events", label: "Events", description: "Sessions, demos, and field activity.", requiresAuth: true },
  { path: "/app/messages", label: "Messages", description: "Conversation stream and handoff notes.", requiresAuth: true },
  { path: "/app/my-meetups", label: "My Meetups", description: "Scheduled follow-ups and working sessions.", requiresAuth: true },
  { path: "/app/notifications", label: "Notifications", description: "Platform alerts and task prompts.", requiresAuth: true },
  { path: "/app/payment-subscription", label: "Subscription", description: "Billing posture and product access.", requiresAuth: true },
  { path: "/app/profile", label: "Profile", description: "Identity and account posture.", requiresAuth: true },
  { path: "/app/profile-edit", label: "Edit Profile", description: "Update public and internal profile details.", requiresAuth: true },
  { path: "/app/saved-venues", label: "Saved Venues", description: "Pinned sites, branches, and spaces.", requiresAuth: true },
  { path: "/app/settings", label: "Settings", description: "Workspace preferences and security controls.", requiresAuth: true },
];
