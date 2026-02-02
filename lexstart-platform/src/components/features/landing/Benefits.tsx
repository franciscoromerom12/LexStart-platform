"use client";

import { Shield, Award, Clock, Target, Sparkles, Globe } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    title: 'Perfiles verificados',
    description: 'Todos los estudios jurídicos pasan por un proceso de verificación para garantizar legitimidad.',
  },
  {
    icon: Award,
    title: 'Certificaciones digitales',
    description: 'Obtén certificados verificables que validan tu experiencia profesional.',
  },
  {
    icon: Clock,
    title: 'Proceso ágil',
    description: 'Postula en minutos y recibe respuestas rápidas de los estudios.',
  },
  {
    icon: Target,
    title: 'Match inteligente',
    description: 'Nuestro sistema sugiere pasantías acordes a tu perfil y aspiraciones.',
  },
  {
    icon: Sparkles,
    title: 'Desarrollo profesional',
    description: 'Accede a recursos y consejos para mejorar tu perfil y habilidades.',
  },
  {
    icon: Globe,
    title: 'Red de contactos',
    description: 'Conecta con profesionales y amplía tu red en el mundo jurídico.',
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            ¿Por qué elegir LextStart?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Herramientas diseñadas para impulsar tu carrera legal
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group p-8 bg-card rounded-2xl border border-border/50 hover:border-accent/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 mb-6 bg-gradient-gold rounded-xl flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform duration-300">
                <benefit.icon className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
