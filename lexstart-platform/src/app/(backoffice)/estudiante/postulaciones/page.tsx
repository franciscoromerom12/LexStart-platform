"use client";

import { DashboardLayout } from '@/components/features/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockApplications, mockInternships } from '@/lib/data/mockData';
import { 
  LayoutDashboard, 
  Search, 
  FileText, 
  Award, 
  Users, 
  Settings,
  MessageSquare,
  Lightbulb,
  Building2,
  Calendar,
  Eye,
  Download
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

const statusConfig = {
  pending: { label: 'Pendiente', color: 'bg-yellow-100 text-yellow-700' },
  reviewing: { label: 'En revisión', color: 'bg-blue-100 text-blue-700' },
  accepted: { label: 'Aceptado', color: 'bg-green-100 text-green-700' },
  rejected: { label: 'Rechazado', color: 'bg-red-100 text-red-700' },
};

export default function StudentApplications() {
  return (
    <DashboardLayout navItems={navItems} title="Mis Postulaciones">
      <div className="mb-6">
        <p className="text-muted-foreground">
          Revisa el estado de todas tus postulaciones a pasantías.
        </p>
      </div>

      {mockApplications.length > 0 ? (
        <div className="space-y-4">
          {mockApplications.map((application) => {
            const internship = mockInternships.find(i => i.id === application.internshipId);
            const status = statusConfig[application.status];
            
            return (
              <div key={application.id} className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {internship?.title || 'Pasantía'}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {internship?.firmName}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          Postulación: {new Date(application.appliedAt).toLocaleDateString('es-CL')}
                        </span>
                        {internship?.location && (
                          <span>{internship.location}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <Badge className={status.color}>{status.label}</Badge>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/estudiante/pasantias/${internship?.id}`}>
                          <Eye className="w-4 h-4 mr-1" />
                          Ver pasantía
                        </Link>
                      </Button>
                      {application.status === 'accepted' && (
                        <Button variant="gold" size="sm">
                          <Download className="w-4 h-4 mr-1" />
                          Certificado
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {application.coverLetter && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-1">Carta de presentación:</p>
                    <p className="text-sm text-foreground line-clamp-2">{application.coverLetter}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-card border border-border rounded-xl">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-2">No tienes postulaciones</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Comienza explorando las pasantías disponibles
          </p>
          <Button variant="hero" asChild>
            <Link href="/estudiante/pasantias">
              <Search className="w-4 h-4 mr-2" />
              Buscar pasantías
            </Link>
          </Button>
        </div>
      )}
    </DashboardLayout>
  );
}
