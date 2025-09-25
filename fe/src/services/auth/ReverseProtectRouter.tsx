import { Navigate } from "react-router-dom";
import type { JSX } from "react";
import Swal from "sweetalert2";

interface ReverseProtectRouteProps {
  children: JSX.Element;
}

export default function ReverseProtectRoute({ children, }: ReverseProtectRouteProps) {
  const isAuthenticated: string | null = localStorage.getItem("accessToken");

  if (isAuthenticated !== null) {
    Swal.fire("잘못된 접근입니다.");
    return <Navigate to="/recommend" replace />;
  }

  return children;
}
