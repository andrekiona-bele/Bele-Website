import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "../components/AppLayout";
import { AuthGuard } from "../components/AuthGuard";
import { RequireRole } from "../middleware/RequireRole";
import AboutPage from "../pages/about";
import AuthCallbackPage from "../pages/auth-callback";
import ConnectionsPage from "../pages/connections";
import DashboardPage, { AdminDashboardPage, ClientDashboardPage, PartnerDashboardPage, SalesDashboardPage } from "../pages/dashboard";
import EventsPage from "../pages/events";
import HomePage from "../pages/home";
import HowToPage from "../pages/how-to";
import LoggedOutPage from "../pages/logged-out";
import MessagesPage from "../pages/messages";
import MyMeetupsPage from "../pages/my-meetups";
import NotFoundPage from "../pages/not-found";
import NotificationsPage from "../pages/notifications";
import PaymentSubscriptionPage from "../pages/payment-subscription";
import ProfileEditPage from "../pages/profile-edit";
import ProfilePage from "../pages/profile";
import SavedVenuesPage from "../pages/saved-venues";
import SettingsPage from "../pages/settings";
import SignInPage from "../pages/sign-in";
import SignUpPage from "../pages/sign-up";
import StatusPage from "../pages/status";
import SupportPage from "../pages/support";

export const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/about", element: <AboutPage /> },
  { path: "/how-to", element: <HowToPage /> },
  { path: "/support", element: <SupportPage /> },
  { path: "/sign-in", element: <SignInPage /> },
  { path: "/sign-up", element: <SignUpPage /> },
  { path: "/auth-callback", element: <AuthCallbackPage /> },
  { path: "/logged-out", element: <LoggedOutPage /> },
  { path: "/status", element: <StatusPage /> },
  {
    element: <AuthGuard />,
    children: [
      {
        path: "/app",
        element: <AppLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: "client", element: <RequireRole role="client"><ClientDashboardPage /></RequireRole> },
          { path: "sales", element: <RequireRole role="sales"><SalesDashboardPage /></RequireRole> },
          { path: "partner", element: <RequireRole role="partner"><PartnerDashboardPage /></RequireRole> },
          { path: "admin", element: <RequireRole role="admin"><AdminDashboardPage /></RequireRole> },
          { path: "connections", element: <ConnectionsPage /> },
          { path: "events", element: <EventsPage /> },
          { path: "messages", element: <MessagesPage /> },
          { path: "my-meetups", element: <MyMeetupsPage /> },
          { path: "notifications", element: <NotificationsPage /> },
          { path: "payment-subscription", element: <RequireRole role="client"><PaymentSubscriptionPage /></RequireRole> },
          { path: "profile", element: <ProfilePage /> },
          { path: "profile-edit", element: <ProfileEditPage /> },
          { path: "saved-venues", element: <SavedVenuesPage /> },
          { path: "settings", element: <SettingsPage /> },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
