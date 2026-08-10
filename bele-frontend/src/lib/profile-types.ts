export type PortalRole = "client" | "sales" | "partner" | "admin";
export type BackendUserType = "CLIENT" | "SALESPERSON" | "PARTNER" | "ADMIN";

export type UserProfile = {
  id: string;
  email: string;
  fullName: string;
  userType: BackendUserType;
  emailVerified: boolean;
};

export type NavigationItem = {
  path: string;
  label: string;
  description: string;
  requiresAuth?: boolean;
  roles?: PortalRole[];
};

export const portalLabels: Record<PortalRole, string> = {
  client: "Client workspace",
  sales: "Sales board",
  partner: "Partner board",
  admin: "Admin control room",
};

export function roleFromUserType(userType?: BackendUserType | null): PortalRole {
  if (userType === "SALESPERSON") return "sales";
  if (userType === "PARTNER") return "partner";
  if (userType === "ADMIN") return "admin";
  return "client";
}
