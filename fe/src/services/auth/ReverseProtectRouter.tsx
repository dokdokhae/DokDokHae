import { Navigate } from "react-router-dom";
import type { JSX } from "react";

interface ReverseProtectRouteProps {
  children: JSX.Element;
}

export default function ReverseProtectRoute({
  children,
}: ReverseProtectRouteProps) {
  const isAuthenticated = localStorage.getItem("accessToken");

  if (isAuthenticated) {
    window.alert("잘못된 접근입니다.");
    return <Navigate to="/" replace />;
  }

  return children;
}
