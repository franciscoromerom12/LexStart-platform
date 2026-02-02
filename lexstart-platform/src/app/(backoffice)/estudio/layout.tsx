"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function EstudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute allowedRoles={["firm"]}>{children}</ProtectedRoute>;
}
