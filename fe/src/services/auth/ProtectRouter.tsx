import { Navigate } from "react-router-dom";
import type { JSX } from "react";
import Swal from "sweetalert2";

interface ProtectRouteProps {
  children: JSX.Element;
}

export default function ProtectRoute({ children }: ProtectRouteProps) {
  const isAuthenticated: string | null = localStorage.getItem("accessToken");

  if (isAuthenticated === null) {
    // localStorage.setItem(
    //   "redirectPath",
    //   window.location.pathname + window.location.search,
    // );
    Swal.fire("로그인 후 사용할 수 있습니다.");
    return <Navigate to="/" replace />;
  }

  return children;
}
