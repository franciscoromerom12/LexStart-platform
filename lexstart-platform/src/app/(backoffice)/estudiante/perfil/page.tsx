"use client";

import { useState } from 'react';
import { DashboardLayout } from '@/components/features/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { mockStudents } from '@/lib/data/mockData';
import { 
  LayoutDashboard, 
  Search, 
  FileText, 
  Award, 
  Users, 
  Settings,
  MessageSquare,
  Lightbulb,
  User,
  GraduationCap,
  Mail,
  BookOpen,
  Plus,
  X,
  Save,
  Upload
} from 'lucide-react';
import { toast } from 'sonner';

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

export default function StudentProfile() {
  const { user } = useAuth();
  const studentProfile = mockStudents[0];

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [university, setUniversity] = useState(studentProfile.university);
  const [yearOfStudy, setYearOfStudy] = useState(studentProfile.yearOfStudy.toString());
  const [gpa, setGpa] = useState(studentProfile.gpa.toString());
  const [bio, setBio] = useState(studentProfile.bio);
  const [skills, setSkills] = useState<string[]>(studentProfile.skills);
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSave = () => {
    toast.success('Perfil actualizado correctamente');
  };

  return (
    <DashboardLayout navItems={navItems} title="Mi Perfil">
      <div className="max-w-3xl">
        {/* Profile Header */}
        <div className="bg-gradient-hero rounded-2xl p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-primary-foreground/20 rounded-full flex items-center justify-center border-4 border-primary-foreground/30">
              <User className="w-12 h-12 text-primary-foreground" />
            </div>
            <div className="text-center sm:text-left">
              <h2 className="font-serif text-2xl font-bold text-primary-foreground mb-1">
                {user?.name}
              </h2>
              <p className="text-primary-foreground/80 mb-2">{university}</p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <Badge variant="secondary" className="bg-accent/20 text-accent border-0">
                  <GraduationCap className="w-3 h-3 mr-1" />
                  {yearOfStudy}º año
                </Badge>
                <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground border-0">
                  Promedio: {gpa}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-6">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Información Personal
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre completo</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11"
              />
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-primary" />
              Información Académica
            </h3>

            <div className="grid sm:grid-cols-3 gap-4 mb-4">
              <div className="space-y-2">
                <Label htmlFor="university">Universidad</Label>
                <Input
                  id="university"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Año de carrera</Label>
                <Input
                  id="year"
                  type="number"
                  min="1"
                  max="7"
                  value={yearOfStudy}
                  onChange={(e) => setYearOfStudy(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gpa">Promedio (1-7)</Label>
                <Input
                  id="gpa"
                  type="number"
                  step="0.1"
                  min="1"
                  max="7"
                  value={gpa}
                  onChange={(e) => setGpa(e.target.value)}
                  className="h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Biografía / Presentación</Label>
              <Textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                placeholder="Cuéntanos sobre ti, tus intereses y objetivos profesionales..."
              />
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-primary" />
              Habilidades
            </h3>

            <div className="flex flex-wrap gap-2 mb-4">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="gap-1 pr-1">
                  {skill}
                  <button
                    onClick={() => handleRemoveSkill(skill)}
                    className="ml-1 p-0.5 hover:bg-foreground/10 rounded-full"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Agregar habilidad..."
                className="h-10"
                onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
              />
              <Button variant="outline" size="sm" onClick={handleAddSkill}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-primary" />
              Documentos
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 border-2 border-dashed border-border rounded-lg text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">Subir CV</p>
                <p className="text-xs text-muted-foreground">PDF, máx. 5MB</p>
              </div>
              <div className="p-4 border-2 border-dashed border-border rounded-lg text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">Certificado Académico</p>
                <p className="text-xs text-muted-foreground">PDF, máx. 5MB</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <Button variant="hero" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Guardar cambios
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
