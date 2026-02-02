"use client";

import { platformStats } from '@/lib/data/mockData';
import { School, Briefcase, Users, Trophy } from 'lucide-react';

const stats = [
  {
    icon: School,
    value: platformStats.universities,
    label: 'Universidades asociadas',
    suffix: '+',
  },
  {
    icon: Briefcase,
    value: platformStats.publishedInternships,
    label: 'Pasantías publicadas',
    suffix: '+',
  },
  {
    icon: Users,
    value: platformStats.activeStudents,
    label: 'Estudiantes activos',
    suffix: '+',
  },
  {
    icon: Trophy,
    value: platformStats.placedStudents,
    label: 'Estudiantes colocados',
    suffix: '',
  },
];

export function Stats() {
  return (
    <section id="estadisticas" className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border border-primary-foreground/30 rounded-full" />
        <div className="absolute bottom-10 right-10 w-60 h-60 border border-primary-foreground/20 rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-20 h-20 border border-primary-foreground/20 rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Impacto de LextStart
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Números que reflejan nuestro compromiso con la educación legal
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-xl flex items-center justify-center">
                <stat.icon className="w-8 h-8 text-accent" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                {stat.value.toLocaleString()}{stat.suffix}
              </div>
              <div className="text-sm text-primary-foreground/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
