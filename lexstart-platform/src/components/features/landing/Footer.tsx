"use client";

import Link from "next/link";
import { Scale, Linkedin, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Scale className="w-5 h-5 text-foreground" />
              </div>
              <span className="font-serif text-xl font-bold text-secondary-foreground">
                Lext<span className="text-accent">Start</span>
              </span>
            </Link>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed">
              La plataforma que conecta el talento legal con las mejores
              oportunidades profesionales.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-secondary-foreground mb-4">
              Plataforma
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/#como-funciona"
                  className="text-secondary-foreground/70 hover:text-accent transition-colors"
                >
                  ¿Cómo funciona?
                </Link>
              </li>
              <li>
                <Link
                  href="/estudiante/pasantias"
                  className="text-secondary-foreground/70 hover:text-accent transition-colors"
                >
                  Buscar pasantías
                </Link>
              </li>
              <li>
                <Link
                  href="/registro?tipo=estudio"
                  className="text-secondary-foreground/70 hover:text-accent transition-colors"
                >
                  Para estudios
                </Link>
              </li>
              <li>
                <Link
                  href="/registro?tipo=estudiante"
                  className="text-secondary-foreground/70 hover:text-accent transition-colors"
                >
                  Para estudiantes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-secondary-foreground mb-4">
              Legal
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/terminos"
                  className="text-secondary-foreground/70 hover:text-accent transition-colors"
                >
                  Términos y condiciones
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidad"
                  className="text-secondary-foreground/70 hover:text-accent transition-colors"
                >
                  Política de privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/cookies"
                  className="text-secondary-foreground/70 hover:text-accent transition-colors"
                >
                  Política de cookies
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-secondary-foreground mb-4">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:contacto@lextstart.com"
                  className="text-secondary-foreground/70 hover:text-accent transition-colors"
                >
                  contacto@lextstart.com
                </a>
              </li>
              <li>
                <Link
                  href="/soporte"
                  className="text-secondary-foreground/70 hover:text-accent transition-colors"
                >
                  Centro de ayuda
                </Link>
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                className="text-secondary-foreground/70 hover:text-accent transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-secondary-foreground/70 hover:text-accent transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-secondary-foreground/70 hover:text-accent transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-secondary-foreground/50">
            © {new Date().getFullYear()} LextStart. Todos los derechos
            reservados.
          </p>
          <p className="text-xs text-secondary-foreground/40">
            Hecho con ❤️ para la comunidad jurídica
          </p>
        </div>
      </div>
    </footer>
  );
}
