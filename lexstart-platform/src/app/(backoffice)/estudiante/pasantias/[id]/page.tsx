"use client";

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { DashboardLayout } from '@/components/features/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockInternships } from '@/lib/data/mockData';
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
  MapPin,
  Clock,
  Calendar,
  DollarSign,
  Briefcase,
  ArrowLeft,
  Bookmark,
  Send,
  CheckCircle
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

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

export default function InternshipDetail() {
  const params = useParams();
  const id = params.id as string;
  const internship = mockInternships.find(i => i.id === id) || mockInternships[0];
  const [isSaved, setIsSaved] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const modalityColors = {
    presencial: 'bg-blue-100 text-blue-700',
    remoto: 'bg-green-100 text-green-700',
    mixto: 'bg-purple-100 text-purple-700',
  };

  const handleApply = () => {
    setHasApplied(true);
    toast.success('¡Postulación enviada exitosamente!');
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    toast.success(isSaved ? 'Removido de guardados' : 'Guardado en favoritos');
  };

  return (
    <DashboardLayout navItems={navItems} title="Detalle de Pasantía">
      <Link href="/estudiante/pasantias" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Volver al buscador
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h1 className="font-serif text-2xl font-bold text-foreground mb-1">
                    {internship.title}
                  </h1>
                  <p className="text-muted-foreground">{internship.firmName}</p>
                </div>
              </div>
              <button 
                onClick={handleSave}
                className={cn(
                  "p-3 rounded-lg transition-colors",
                  isSaved 
                    ? "text-accent bg-accent/10" 
                    : "text-muted-foreground hover:text-accent hover:bg-accent/10"
                )}
              >
                <Bookmark className={cn("w-6 h-6", isSaved && "fill-current")} />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{internship.practiceArea}</Badge>
              <Badge className={modalityColors[internship.modality]}>
                {internship.modality.charAt(0).toUpperCase() + internship.modality.slice(1)}
              </Badge>
              {internship.compensation && (
                <Badge variant="outline" className="text-accent border-accent/30">
                  {internship.compensation}
                </Badge>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-semibold text-foreground mb-4">Descripción</h2>
            <p className="text-muted-foreground leading-relaxed">
              {internship.description}
            </p>
          </div>

          {/* Requirements */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-semibold text-foreground mb-4">Requisitos</h2>
            <ul className="space-y-3">
              {internship.requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Apply Card */}
          <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{internship.location}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{internship.duration}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">
                  Inicio: {new Date(internship.startDate).toLocaleDateString('es-CL')}
                </span>
              </div>
              {internship.compensation && (
                <div className="flex items-center gap-3 text-sm">
                  <DollarSign className="w-5 h-5 text-muted-foreground" />
                  <span className="text-foreground">{internship.compensation}</span>
                </div>
              )}
            </div>

            <div className="p-4 bg-muted/50 rounded-lg mb-6">
              <p className="text-xs text-muted-foreground mb-1">Fecha límite de postulación</p>
              <p className="font-semibold text-foreground">
                {new Date(internship.applicationDeadline).toLocaleDateString('es-CL', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>

            {hasApplied ? (
              <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="font-semibold text-green-800">¡Ya postulaste!</p>
                <p className="text-sm text-green-700">
                  Revisa el estado en tus postulaciones
                </p>
              </div>
            ) : (
              <Button variant="hero" size="lg" className="w-full" onClick={handleApply}>
                <Send className="w-5 h-5 mr-2" />
                Postular ahora
              </Button>
            )}
          </div>

          {/* Firm Info */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="font-semibold text-foreground mb-4">Sobre el estudio</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="font-medium text-foreground">{internship.firmName}</p>
                <p className="text-sm text-muted-foreground">{internship.location}</p>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              Ver perfil del estudio
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
