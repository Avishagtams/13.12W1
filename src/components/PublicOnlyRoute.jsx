import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../auth";

export default function PublicOnlyRoute() {
  const { user } = useAuth();
  const location = useLocation();

  if (user) {
    const from = location.state?.from || "/movies";
    return <Navigate to={from} replace />;
  }

  return <Outlet />;
}