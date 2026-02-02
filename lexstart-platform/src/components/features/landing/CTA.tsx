"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            ¿Listo para dar el siguiente paso en tu carrera legal?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Únete a miles de estudiantes y estudios jurídicos que ya confían en LextStart 
            para conectar talento con oportunidades.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" asChild className="group">
              <Link href="/registro">
                Comenzar ahora
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <Link href="/login">
                Ya tengo cuenta
              </Link>
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Registro gratuito • Sin compromisos • Soporte 24/7
          </p>
        </div>
      </div>
    </section>
  );
}
