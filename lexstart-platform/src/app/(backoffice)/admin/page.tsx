"use client";

import { DashboardLayout } from '@/components/features/dashboard/DashboardLayout';
import { StatCard } from '@/components/features/dashboard/StatCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { mockInternships, mockStudents, mockFirms, mockApplications, platformStats } from '@/lib/data/mockData';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  FileText,
  Shield,
  Settings,
  BarChart3,
  CreditCard,
  HelpCircle,
  GraduationCap,
  Briefcase,
  TrendingUp,
  CheckCircle,
  Clock,
  AlertTriangle,
  Eye,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: 'Usuarios', href: '/admin/usuarios', icon: <Users className="w-5 h-5" /> },
  { label: 'Estudios Jurídicos', href: '/admin/estudios', icon: <Building2 className="w-5 h-5" /> },
  { label: 'Pasantías', href: '/admin/pasantias', icon: <Briefcase className="w-5 h-5" /> },
  { label: 'Verificaciones', href: '/admin/verificaciones', icon: <Shield className="w-5 h-5" /> },
  { label: 'Reportes', href: '/admin/reportes', icon: <BarChart3 className="w-5 h-5" /> },
  { label: 'Suscripciones', href: '/admin/suscripciones', icon: <CreditCard className="w-5 h-5" /> },
  { label: 'Soporte', href: '/admin/soporte', icon: <HelpCircle className="w-5 h-5" /> },
  { label: 'Configuración', href: '/admin/configuracion', icon: <Settings className="w-5 h-5" /> },
];

export default function AdminDashboard() {
  const { user } = useAuth();

  const stats = {
    totalStudents: platformStats.activeStudents,
    totalFirms: mockFirms.length,
    totalInternships: platformStats.publishedInternships,
    totalApplications: mockApplications.length,
    pendingVerifications: 12,
    activeThisMonth: 156,
  };

  const pendingVerifications = [
    { id: 1, type: 'firm', name: 'Estudio Nuevos Asociados', date: '2024-01-10' },
    { id: 2, type: 'student', name: 'Certificado - Juan Pérez', date: '2024-01-11' },
    { id: 3, type: 'firm', name: 'Abogados del Sur SpA', date: '2024-01-12' },
    { id: 4, type: 'student', name: 'Transcript - María López', date: '2024-01-12' },
  ];

  const recentActivity = [
    { action: 'Nuevo estudio registrado', subject: 'Miranda Legal SpA', time: 'Hace 2 horas' },
    { action: 'Pasantía publicada', subject: 'Derecho Tributario - Bufete Central', time: 'Hace 3 horas' },
    { action: 'Documento verificado', subject: 'Certificado académico', time: 'Hace 5 horas' },
    { action: 'Nuevo estudiante', subject: 'Universidad de Concepción', time: 'Hace 6 horas' },
  ];

  return (
    <DashboardLayout navItems={navItems} title="Panel Administrativo">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
          Panel de Administración 🛡️
        </h2>
        <p className="text-muted-foreground">
          Monitorea y gestiona todos los aspectos de la plataforma LextStart.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Estudiantes Registrados"
          value={stats.totalStudents.toLocaleString()}
          icon={<GraduationCap className="w-6 h-6 text-primary" />}
          variant="primary"
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="Estudios Jurídicos"
          value={stats.totalFirms}
          icon={<Building2 className="w-6 h-6 text-accent" />}
          variant="accent"
        />
        <StatCard
          title="Pasantías Publicadas"
          value={stats.totalInternships}
          icon={<Briefcase className="w-6 h-6 text-green-600" />}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Verificaciones Pendientes"
          value={stats.pendingVerifications}
          icon={<Shield className="w-6 h-6 text-orange-500" />}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link 
          href="/admin/usuarios"
          className="p-5 bg-card border border-border rounded-xl hover:shadow-md hover:border-primary/30 transition-all group"
        >
          <Users className="w-6 h-6 mb-3 text-primary" />
          <h3 className="font-semibold text-foreground text-sm mb-1">Gestionar Usuarios</h3>
          <p className="text-xs text-muted-foreground">
            Ver y administrar cuentas
          </p>
        </Link>

        <Link 
          href="/admin/verificaciones"
          className="p-5 bg-card border border-border rounded-xl hover:shadow-md hover:border-accent/30 transition-all group relative"
        >
          <Shield className="w-6 h-6 mb-3 text-accent" />
          <h3 className="font-semibold text-foreground text-sm mb-1">Verificaciones</h3>
          <p className="text-xs text-muted-foreground">
            Revisar documentos pendientes
          </p>
          {stats.pendingVerifications > 0 && (
            <span className="absolute top-3 right-3 w-5 h-5 bg-destructive text-destructive-foreground text-xs font-bold rounded-full flex items-center justify-center">
              {stats.pendingVerifications}
            </span>
          )}
        </Link>

        <Link 
          href="/admin/reportes"
          className="p-5 bg-card border border-border rounded-xl hover:shadow-md hover:border-green-500/30 transition-all group"
        >
          <BarChart3 className="w-6 h-6 mb-3 text-green-600" />
          <h3 className="font-semibold text-foreground text-sm mb-1">Ver Reportes</h3>
          <p className="text-xs text-muted-foreground">
            Estadísticas y métricas
          </p>
        </Link>

        <Link 
          href="/admin/configuracion"
          className="p-5 bg-card border border-border rounded-xl hover:shadow-md transition-all group"
        >
          <Settings className="w-6 h-6 mb-3 text-muted-foreground" />
          <h3 className="font-semibold text-foreground text-sm mb-1">Configuración</h3>
          <p className="text-xs text-muted-foreground">
            Ajustes del sistema
          </p>
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Pending Verifications */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg font-semibold text-foreground flex items-center gap-2">
              <Shield className="w-5 h-5 text-accent" />
              Verificaciones Pendientes
            </h3>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/verificaciones">Ver todas</Link>
            </Button>
          </div>

          <div className="space-y-3">
            {pendingVerifications.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    item.type === 'firm' ? 'bg-accent/10' : 'bg-primary/10'
                  }`}>
                    {item.type === 'firm' ? (
                      <Building2 className="w-5 h-5 text-accent" />
                    ) : (
                      <FileText className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-1" />
                  Revisar
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg font-semibold text-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Actividad Reciente
            </h3>
          </div>

          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm text-foreground">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.subject}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform Health */}
      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        <div className="p-6 bg-green-50 border border-green-200 rounded-xl">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="font-semibold text-green-800">Sistema Operativo</span>
          </div>
          <p className="text-sm text-green-700">
            Todos los servicios funcionando correctamente
          </p>
        </div>

        <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <span className="font-semibold text-blue-800">Usuarios Activos Hoy</span>
          </div>
          <p className="text-2xl font-bold text-blue-700">
            {stats.activeThisMonth}
          </p>
        </div>

        <div className="p-6 bg-amber-50 border border-amber-200 rounded-xl">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span className="font-semibold text-amber-800">Tickets de Soporte</span>
          </div>
          <p className="text-sm text-amber-700">
            5 tickets abiertos pendientes de respuesta
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
