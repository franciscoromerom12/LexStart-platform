"use client";

import { DashboardLayout } from '@/components/features/dashboard/DashboardLayout';
import { StatCard } from '@/components/features/dashboard/StatCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { mockInternships, mockApplications, mockStudents } from '@/lib/data/mockData';
import { 
  LayoutDashboard, 
  Plus, 
  FileText, 
  Users, 
  Settings,
  MessageSquare,
  BarChart3,
  Building2,
  Briefcase,
  Clock,
  UserCheck,
  TrendingUp,
  ArrowRight,
  Eye,
  GraduationCap
} from 'lucide-react';
import Link from 'next/link';

const navItems = [
  { label: 'Dashboard', href: '/estudio', icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: 'Publicar Pasantía', href: '/estudio/nueva-pasantia', icon: <Plus className="w-5 h-5" /> },
  { label: 'Mis Pasantías', href: '/estudio/pasantias', icon: <Briefcase className="w-5 h-5" /> },
  { label: 'Postulaciones', href: '/estudio/postulaciones', icon: <FileText className="w-5 h-5" /> },
  { label: 'Buscar Estudiantes', href: '/estudio/estudiantes', icon: <Users className="w-5 h-5" /> },
  { label: 'Mensajes', href: '/estudio/mensajes', icon: <MessageSquare className="w-5 h-5" /> },
  { label: 'Reportes', href: '/estudio/reportes', icon: <BarChart3 className="w-5 h-5" /> },
  { label: 'Perfil del Estudio', href: '/estudio/perfil', icon: <Building2 className="w-5 h-5" /> },
  { label: 'Configuración', href: '/estudio/configuracion', icon: <Settings className="w-5 h-5" /> },
];

export default function FirmDashboard() {
  const { user } = useAuth();
  
  const firmInternships = mockInternships.filter(i => i.firmId === 'f1').slice(0, 3);
  const recentApplications = mockApplications.slice(0, 5);

  const stats = {
    activeInternships: mockInternships.filter(i => i.status === 'published').length,
    totalApplications: mockApplications.length,
    pendingReview: mockApplications.filter(a => a.status === 'pending' || a.status === 'reviewing').length,
    acceptedStudents: mockApplications.filter(a => a.status === 'accepted').length,
  };

  return (
    <DashboardLayout navItems={navItems} title="Dashboard del Estudio">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
          Bienvenido, {user?.name} 👋
        </h2>
        <p className="text-muted-foreground">
          Gestiona tus pasantías y encuentra el talento legal que tu estudio necesita.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Pasantías Activas"
          value={stats.activeInternships}
          icon={<Briefcase className="w-6 h-6 text-primary" />}
          variant="primary"
        />
        <StatCard
          title="Postulaciones Totales"
          value={stats.totalApplications}
          icon={<FileText className="w-6 h-6 text-accent" />}
          variant="accent"
        />
        <StatCard
          title="Pendientes de Revisión"
          value={stats.pendingReview}
          icon={<Clock className="w-6 h-6 text-orange-500" />}
        />
        <StatCard
          title="Estudiantes Aceptados"
          value={stats.acceptedStudents}
          icon={<UserCheck className="w-6 h-6 text-green-600" />}
          trend={{ value: 25, isPositive: true }}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <Link 
          href="/estudio/nueva-pasantia"
          className="p-6 bg-gradient-gold rounded-xl hover:shadow-lg transition-all group"
        >
          <Plus className="w-8 h-8 mb-4 text-foreground" />
          <h3 className="font-semibold text-foreground mb-1">Publicar Pasantía</h3>
          <p className="text-sm text-foreground/80 mb-4">
            Crea una nueva oferta de pasantía
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground">
            Crear ahora
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>

        <Link 
          href="/estudio/estudiantes"
          className="p-6 bg-card border border-border rounded-xl hover:shadow-lg hover:border-primary/30 transition-all group"
        >
          <Users className="w-8 h-8 mb-4 text-primary" />
          <h3 className="font-semibold text-foreground mb-1">Buscar Estudiantes</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Encuentra candidatos con filtros avanzados
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
            Explorar talento
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>

        <Link 
          href="/estudio/postulaciones"
          className="p-6 bg-card border border-border rounded-xl hover:shadow-lg hover:border-accent/30 transition-all group"
        >
          <FileText className="w-8 h-8 mb-4 text-accent" />
          <h3 className="font-semibold text-foreground mb-1">Revisar Postulaciones</h3>
          <p className="text-sm text-muted-foreground mb-4">
            {stats.pendingReview} postulaciones pendientes
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            Ver postulaciones
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Applications */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Postulaciones Recientes
            </h3>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/estudio/postulaciones">Ver todas</Link>
            </Button>
          </div>

          <div className="space-y-4">
            {recentApplications.map((app) => {
              const student = mockStudents.find(s => s.id === app.studentId);
              const internship = mockInternships.find(i => i.id === app.internshipId);
              
              const statusColors = {
                pending: 'bg-yellow-100 text-yellow-700',
                reviewing: 'bg-blue-100 text-blue-700',
                accepted: 'bg-green-100 text-green-700',
                rejected: 'bg-red-100 text-red-700',
              };

              const statusLabels = {
                pending: 'Pendiente',
                reviewing: 'En revisión',
                accepted: 'Aceptado',
                rejected: 'Rechazado',
              };

              return (
                <div key={app.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">
                        {student?.university || 'Estudiante'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {internship?.title || 'Pasantía'}
                      </p>
                    </div>
                  </div>
                  <Badge className={statusColors[app.status]}>
                    {statusLabels[app.status]}
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Candidates */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Candidatos Destacados
            </h3>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/estudio/estudiantes">Buscar más</Link>
            </Button>
          </div>

          <div className="space-y-4">
            {mockStudents.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      {student.university}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {student.yearOfStudy}º año • Promedio: {student.gpa.toFixed(1)}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Insight */}
      <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-xl">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-1">Tu desempeño este mes</h4>
            <p className="text-sm text-muted-foreground">
              Has recibido un 25% más de postulaciones comparado con el mes anterior. 
              Las pasantías en Derecho Corporativo tienen mayor demanda. Considera publicar más 
              ofertas en esta área para atraer talento de calidad.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
