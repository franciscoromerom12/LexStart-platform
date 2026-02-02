"use client";

import { DashboardLayout } from '@/components/features/dashboard/DashboardLayout';
import { StatCard } from '@/components/features/dashboard/StatCard';
import { InternshipCard } from '@/components/features/internships/InternshipCard';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { mockInternships, mockApplications } from '@/lib/data/mockData';
import { 
  LayoutDashboard, 
  Search, 
  FileText, 
  Award, 
  Users, 
  Settings,
  MessageSquare,
  Lightbulb,
  Briefcase,
  Clock,
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

const navItems = [
  { label: 'Dashboard', href: '/estudiante', icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: 'Buscar Pasantías', href: '/estudiante/pasantias', icon: <Search className="w-5 h-5" /> },
  { label: 'Mis Postulaciones', href: '/estudiante/postulaciones', icon: <FileText className="w-5 h-5" /> },
  { label: 'Certificaciones', href: '/estudiante/certificaciones', icon: <Award className="w-5 h-5" /> },
  { label: 'Referencias', href: '/estudiante/referencias', icon: <Users className="w-5 h-5" /> },
  { label: 'Mensajes', href: '/estudiante/mensajes', icon: <MessageSquare className="w-5 h-5" /> },
  { label: 'Recomendaciones', href: '/estudiante/recomendaciones', icon: <Lightbulb className="w-5 h-5" /> },
  { label: 'Configuración', href: '/estudiante/configuracion', icon: <Settings className="w-5 h-5" /> },
];

export default function EstudianteDashboardPage() {
  const { user } = useAuth();
  const recentInternships = mockInternships.slice(0, 3);
  
  const stats = {
    applications: mockApplications.length,
    pending: mockApplications.filter(a => a.status === 'pending').length,
    accepted: mockApplications.filter(a => a.status === 'accepted').length,
    profileViews: 45,
  };

  return (
    <DashboardLayout navItems={navItems} title="Dashboard">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
          ¡Hola, {user?.name?.split(' ')[0]}! 👋
        </h2>
        <p className="text-muted-foreground">
          Aquí tienes un resumen de tu actividad y las últimas oportunidades disponibles.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Postulaciones Totales"
          value={stats.applications}
          icon={<Briefcase className="w-6 h-6 text-primary" />}
          variant="primary"
        />
        <StatCard
          title="En Revisión"
          value={stats.pending}
          icon={<Clock className="w-6 h-6 text-accent" />}
          variant="accent"
        />
        <StatCard
          title="Aceptadas"
          value={stats.accepted}
          icon={<CheckCircle className="w-6 h-6 text-green-600" />}
        />
        <StatCard
          title="Vistas del Perfil"
          value={stats.profileViews}
          icon={<Users className="w-6 h-6 text-muted-foreground" />}
          trend={{ value: 12, isPositive: true }}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <Link 
          href="/estudiante/pasantias"
          className="p-6 bg-gradient-hero rounded-xl text-primary-foreground hover:shadow-lg transition-all group"
        >
          <Search className="w-8 h-8 mb-4" />
          <h3 className="font-semibold mb-1">Buscar Pasantías</h3>
          <p className="text-sm text-primary-foreground/80 mb-4">
            Explora las últimas oportunidades disponibles
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium">
            Explorar
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>

        <Link 
          href="/estudiante/perfil"
          className="p-6 bg-card border border-border rounded-xl hover:shadow-lg hover:border-accent/30 transition-all group"
        >
          <Users className="w-8 h-8 mb-4 text-accent" />
          <h3 className="font-semibold text-foreground mb-1">Completar Perfil</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Mejora tu visibilidad con un perfil completo
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            Editar perfil
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>

        <Link 
          href="/estudiante/recomendaciones"
          className="p-6 bg-card border border-border rounded-xl hover:shadow-lg hover:border-primary/30 transition-all group"
        >
          <Sparkles className="w-8 h-8 mb-4 text-primary" />
          <h3 className="font-semibold text-foreground mb-1">Recomendaciones</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Pasantías sugeridas según tu perfil
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
            Ver sugerencias
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>
      </div>

      {/* Recent Internships */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-xl font-semibold text-foreground">
            Pasantías Destacadas
          </h3>
          <Button variant="ghost" asChild>
            <Link href="/estudiante/pasantias">
              Ver todas
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentInternships.map((internship) => (
            <InternshipCard key={internship.id} internship={internship} />
          ))}
        </div>
      </div>

      {/* Tips Section */}
      <div className="p-6 bg-accent/5 border border-accent/20 rounded-xl">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Lightbulb className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-1">Consejo del día</h4>
            <p className="text-sm text-muted-foreground">
              Mantén tu perfil actualizado y añade tus logros académicos más recientes. 
              Los estudios jurídicos valoran especialmente las referencias de profesores y 
              los certificados de cursos complementarios.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
