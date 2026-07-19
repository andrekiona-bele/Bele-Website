export type PortalRole = "client" | "sales" | "admin";

export type UserProfile = {
  id: string;
  email: string;
  fullName: string;
  userType: "CLIENT" | "SALESPERSON" | "ADMIN";
  emailVerified: boolean;
};

export type NavigationItem = {
  path: string;
  label: string;
  description: string;
  requiresAuth?: boolean;
  role?: PortalRole;
};
