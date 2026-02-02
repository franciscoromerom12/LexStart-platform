"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Scale, Menu, X } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center shadow-petroleum group-hover:scale-105 transition-transform">
            <Scale className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-serif text-xl font-bold text-foreground">
            Lext<span className="text-accent">Start</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/#como-funciona" className="text-sm text-muted-foreground hover:text-foreground transition-colors link-underline">
            ¿Cómo funciona?
          </Link>
          <Link href="/#beneficios" className="text-sm text-muted-foreground hover:text-foreground transition-colors link-underline">
            Beneficios
          </Link>
          <Link href="/#estadisticas" className="text-sm text-muted-foreground hover:text-foreground transition-colors link-underline">
            Estadísticas
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" asChild>
            <Link href="/login">Iniciar sesión</Link>
          </Button>
          <Button variant="gold" asChild>
            <Link href="/registro">Registrarme</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border animate-slide-down">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link 
              href="/#como-funciona" 
              className="text-sm text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              ¿Cómo funciona?
            </Link>
            <Link 
              href="/#beneficios" 
              className="text-sm text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Beneficios
            </Link>
            <Link 
              href="/#estadisticas" 
              className="text-sm text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Estadísticas
            </Link>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Button variant="outline" asChild>
                <Link href="/login">Iniciar sesión</Link>
              </Button>
              <Button variant="gold" asChild>
                <Link href="/registro">Registrarme</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
