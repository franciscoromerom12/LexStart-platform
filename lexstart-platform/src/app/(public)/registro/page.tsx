"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { Scale, Eye, EyeOff, ArrowLeft, Loader2, GraduationCap, Building2 } from "lucide-react";
import { toast } from "sonner";
import type { UserRole } from "@/types";
import { cn } from "@/lib/utils";

function RegisterForm() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("tipo") as "estudiante" | "estudio" | null;
  const [userType, setUserType] = useState<"estudiante" | "estudio">(initialType || "estudiante");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      toast.error("Por favor completa todos los campos");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }
    if (password.length < 6) {
      toast.error("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    setIsLoading(true);
    try {
      const role: UserRole = userType === "estudiante" ? "student" : "firm";
      await register(email, password, role, name);
      toast.success("¡Cuenta creada exitosamente!");
      router.push(userType === "estudiante" ? "/estudiante" : "/estudio");
    } catch {
      toast.error("Error al crear la cuenta. Intenta de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-1 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 border border-primary-foreground/30 rounded-full" />
          <div className="absolute bottom-20 left-20 w-96 h-96 border border-primary-foreground/20 rounded-full" />
        </div>
        <div className="relative z-10 flex flex-col justify-center p-16 text-primary-foreground">
          <h2 className="font-serif text-4xl font-bold mb-6">
            Únete a la comunidad legal más grande
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-md mb-8">
            Miles de estudiantes y estudios jurídicos ya confían en LextStart para
            encontrar las mejores oportunidades y el mejor talento.
          </p>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent text-sm">✓</span>
                </div>
                <span className="text-primary-foreground/90">
                  {i === 1 && "Perfiles verificados"}
                  {i === 2 && "Certificaciones digitales"}
                  {i === 3 && "Proceso 100% digital"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 py-12 bg-background overflow-y-auto">
        <div className="w-full max-w-md mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Volver al inicio
          </Link>
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center shadow-petroleum">
              <Scale className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-serif text-2xl font-bold text-foreground">
              Lext<span className="text-accent">Start</span>
            </span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground mb-2">
            Crear cuenta
          </h1>
          <p className="text-muted-foreground mb-8">
            Completa el formulario para unirte a la plataforma
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              type="button"
              onClick={() => setUserType("estudiante")}
              className={cn(
                "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                userType === "estudiante"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              )}
            >
              <GraduationCap
                className={cn(
                  "w-8 h-8",
                  userType === "estudiante" ? "text-primary" : "text-muted-foreground"
                )}
              />
              <span
                className={cn(
                  "font-medium text-sm",
                  userType === "estudiante" ? "text-primary" : "text-muted-foreground"
                )}
              >
                Soy Estudiante
              </span>
            </button>
            <button
              type="button"
              onClick={() => setUserType("estudio")}
              className={cn(
                "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                userType === "estudio"
                  ? "border-accent bg-accent/5"
                  : "border-border hover:border-accent/50"
              )}
            >
              <Building2
                className={cn(
                  "w-8 h-8",
                  userType === "estudio" ? "text-accent" : "text-muted-foreground"
                )}
              />
              <span
                className={cn(
                  "font-medium text-sm",
                  userType === "estudio" ? "text-accent" : "text-muted-foreground"
                )}
              >
                Soy Estudio
              </span>
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">
                {userType === "estudiante" ? "Nombre completo" : "Nombre del estudio"}
              </Label>
              <Input
                id="name"
                type="text"
                placeholder={
                  userType === "estudiante" ? "Juan Pérez" : "Bufete Legal S.A."
                }
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-12"
              />
            </div>
            <div className="flex items-start gap-3 text-sm">
              <input type="checkbox" id="terms" className="mt-1" required />
              <label htmlFor="terms" className="text-muted-foreground">
                Acepto los{" "}
                <Link href="/terminos" className="text-accent hover:underline">
                  términos y condiciones
                </Link>{" "}
                y la{" "}
                <Link href="/privacidad" className="text-accent hover:underline">
                  política de privacidad
                </Link>
              </label>
            </div>
            <Button
              type="submit"
              variant={userType === "estudiante" ? "hero" : "gold"}
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creando cuenta...
                </>
              ) : (
                "Crear cuenta"
              )}
            </Button>
          </form>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="text-accent font-medium hover:underline">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background"><div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" /></div>}>
      <RegisterForm />
    </Suspense>
  );
}
