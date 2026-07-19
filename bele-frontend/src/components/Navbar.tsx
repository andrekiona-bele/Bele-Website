import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { useQuery } from "@apollo/client/react";
import { ME_QUERY, type MeQueryResult } from "../lib/apolloClient";
import { titleFromPath } from "../lib/utils";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { setProfile } from "../redux/user-slice";

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useAuth();
  const dispatch = useAppDispatch();
  const portal = useAppSelector((state) => state.user.portal);
  const { data } = useQuery<MeQueryResult>(ME_QUERY, { skip: !auth.isAuthenticated });

  useEffect(() => {
    dispatch(setProfile(data?.me ?? null));
  }, [data, dispatch]);

  return (
    <header className="app-navbar">
      <div>
        <span className="eyebrow">{portal} portal</span>
        <h1>{location.pathname === "/app" ? "Operational dashboard" : titleFromPath(location.pathname)}</h1>
      </div>
      <div className="app-navbar__actions">
        <button className="button-secondary" type="button" onClick={() => navigate("/support")}>Support</button>
        <button className="button-primary" type="button" onClick={() => auth.signoutRedirect().catch(() => auth.removeUser())}>
          {data?.me?.fullName ? `Sign out ${data.me.fullName}` : "Sign out"}
        </button>
      </div>
    </header>
  );
}
