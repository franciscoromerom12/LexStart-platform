"use client";

import { UserPlus, Search, FileCheck, Send, Users, CheckCircle } from 'lucide-react';

const studentSteps = [
  {
    icon: UserPlus,
    title: 'Crea tu perfil',
    description: 'Registra tus datos académicos, carga tu CV y certificaciones.',
  },
  {
    icon: Search,
    title: 'Explora pasantías',
    description: 'Busca oportunidades filtradas por área, ubicación y requisitos.',
  },
  {
    icon: FileCheck,
    title: 'Postula y destaca',
    description: 'Envía tu postulación y recibe certificaciones verificables.',
  },
];

const firmSteps = [
  {
    icon: Send,
    title: 'Publica pasantías',
    description: 'Crea ofertas detalladas con requisitos específicos.',
  },
  {
    icon: Users,
    title: 'Encuentra talento',
    description: 'Accede a perfiles verificados y filtra candidatos ideales.',
  },
  {
    icon: CheckCircle,
    title: 'Selecciona y certifica',
    description: 'Gestiona postulaciones y emite certificados digitales.',
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            ¿Cómo funciona?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Un proceso simple y transparente para conectar talento con oportunidades
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Students */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <span className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-sm font-medium text-primary">Para Estudiantes</span>
            </div>
            
            <div className="space-y-6">
              {studentSteps.map((step, index) => (
                <div 
                  key={index}
                  className="flex gap-4 p-6 bg-card rounded-xl border border-border/50 card-hover"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center shadow-petroleum">
                      <step.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                        Paso {index + 1}
                      </span>
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Firms */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full">
              <span className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-sm font-medium text-accent">Para Estudios Jurídicos</span>
            </div>
            
            <div className="space-y-6">
              {firmSteps.map((step, index) => (
                <div 
                  key={index}
                  className="flex gap-4 p-6 bg-card rounded-xl border border-border/50 card-hover"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center shadow-gold">
                      <step.icon className="w-6 h-6 text-foreground" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-accent bg-accent/10 px-2 py-0.5 rounded">
                        Paso {index + 1}
                      </span>
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
