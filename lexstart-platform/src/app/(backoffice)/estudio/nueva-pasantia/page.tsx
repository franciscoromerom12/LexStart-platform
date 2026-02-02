"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/features/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
  Save,
  ArrowLeft,
  X
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';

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

const practiceAreas = [
  'Derecho Corporativo',
  'Litigios',
  'Derecho Laboral',
  'Propiedad Intelectual',
  'Derechos Humanos',
  'Derecho Tributario',
  'Derecho Ambiental',
  'Derecho Penal',
  'Derecho de Familia',
];

export default function CreateInternship() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [practiceArea, setPracticeArea] = useState('');
  const [location, setLocation] = useState('');
  const [modality, setModality] = useState('');
  const [duration, setDuration] = useState('');
  const [compensation, setCompensation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [deadline, setDeadline] = useState('');
  const [minGPA, setMinGPA] = useState('');
  const [minYear, setMinYear] = useState('');
  const [requirements, setRequirements] = useState<string[]>([]);
  const [newRequirement, setNewRequirement] = useState('');

  const handleAddRequirement = () => {
    if (newRequirement.trim()) {
      setRequirements([...requirements, newRequirement.trim()]);
      setNewRequirement('');
    }
  };

  const handleRemoveRequirement = (index: number) => {
    setRequirements(requirements.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !description || !practiceArea || !location || !modality || !duration) {
      toast.error('Por favor completa todos los campos obligatorios');
      return;
    }

    toast.success('¡Pasantía publicada exitosamente!');
    router.push('/estudio/pasantias');
  };

  return (
    <DashboardLayout navItems={navItems} title="Publicar Nueva Pasantía">
      <button 
        onClick={() => router.push('/estudio')}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Volver al dashboard
      </button>

      <div className="max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-semibold text-foreground mb-6 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Información de la Pasantía
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título de la pasantía *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej: Pasantía en Derecho Corporativo"
                  className="h-11"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Área de práctica *</Label>
                  <Select value={practiceArea} onValueChange={setPracticeArea}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Seleccionar área" />
                    </SelectTrigger>
                    <SelectContent>
                      {practiceAreas.map((area) => (
                        <SelectItem key={area} value={area}>{area}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Modalidad *</Label>
                  <Select value={modality} onValueChange={setModality}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Seleccionar modalidad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="presencial">Presencial</SelectItem>
                      <SelectItem value="remoto">Remoto</SelectItem>
                      <SelectItem value="mixto">Mixto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción *</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={5}
                  placeholder="Describe las responsabilidades, el ambiente de trabajo y lo que el estudiante aprenderá..."
                />
              </div>
            </div>
          </div>

          {/* Location & Duration */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-semibold text-foreground mb-6">Ubicación y Duración</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Ubicación *</Label>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ej: Santiago, Chile"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duración *</Label>
                <Input
                  id="duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="Ej: 6 meses"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="startDate">Fecha de inicio</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deadline">Fecha límite de postulación</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="h-11"
                />
              </div>
            </div>
          </div>

          {/* Compensation & Requirements */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-semibold text-foreground mb-6">Compensación y Requisitos</h2>

            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <div className="space-y-2">
                <Label htmlFor="compensation">Remuneración (opcional)</Label>
                <Input
                  id="compensation"
                  value={compensation}
                  onChange={(e) => setCompensation(e.target.value)}
                  placeholder="Ej: $400.000 CLP/mes"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="minGPA">Promedio mínimo</Label>
                <Input
                  id="minGPA"
                  type="number"
                  step="0.1"
                  min="1"
                  max="7"
                  value={minGPA}
                  onChange={(e) => setMinGPA(e.target.value)}
                  placeholder="Ej: 5.0"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="minYear">Año mínimo de carrera</Label>
                <Input
                  id="minYear"
                  type="number"
                  min="1"
                  max="7"
                  value={minYear}
                  onChange={(e) => setMinYear(e.target.value)}
                  placeholder="Ej: 3"
                  className="h-11"
                />
              </div>
            </div>

            <div className="space-y-4">
              <Label>Requisitos adicionales</Label>
              
              <div className="flex flex-wrap gap-2 mb-2">
                {requirements.map((req, index) => (
                  <Badge key={index} variant="secondary" className="gap-1 pr-1">
                    {req}
                    <button
                      type="button"
                      onClick={() => handleRemoveRequirement(index)}
                      className="ml-1 p-0.5 hover:bg-foreground/10 rounded-full"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2">
                <Input
                  value={newRequirement}
                  onChange={(e) => setNewRequirement(e.target.value)}
                  placeholder="Agregar requisito..."
                  className="h-10"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddRequirement())}
                />
                <Button type="button" variant="outline" onClick={handleAddRequirement}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => router.push('/estudio')}>
              Cancelar
            </Button>
            <Button type="submit" variant="gold" size="lg">
              <Save className="w-5 h-5 mr-2" />
              Publicar Pasantía
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
