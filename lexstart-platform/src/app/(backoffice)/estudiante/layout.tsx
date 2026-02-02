"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function EstudianteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute allowedRoles={["student"]}>{children}</ProtectedRoute>;
}
