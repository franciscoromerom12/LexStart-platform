"use client";

import { useState } from 'react';
import { DashboardLayout } from '@/components/features/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { mockStudents } from '@/lib/data/mockData';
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
  Search,
  Filter,
  GraduationCap,
  Eye,
  Send,
  Star
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

const universities = ['Todas', 'Universidad de Chile', 'Pontificia Universidad Católica', 'Universidad Diego Portales'];

export default function StudentSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState('Todas');
  const [minGPA, setMinGPA] = useState('');
  const [minYear, setMinYear] = useState('');

  const filteredStudents = mockStudents.filter((student) => {
    const matchesSearch = student.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesUniversity = selectedUniversity === 'Todas' || student.university === selectedUniversity;
    const matchesGPA = !minGPA || student.gpa >= parseFloat(minGPA);
    const matchesYear = !minYear || student.yearOfStudy >= parseInt(minYear);

    return matchesSearch && matchesUniversity && matchesGPA && matchesYear && student.isActive;
  });

  return (
    <DashboardLayout navItems={navItems} title="Buscar Estudiantes">
      {/* Search and Filters */}
      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Buscar por universidad o habilidades..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Select value={selectedUniversity} onValueChange={setSelectedUniversity}>
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="Universidad" />
            </SelectTrigger>
            <SelectContent>
              {universities.map((uni) => (
                <SelectItem key={uni} value={uni}>{uni}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Promedio mín:</span>
            <Input
              type="number"
              step="0.1"
              min="1"
              max="7"
              value={minGPA}
              onChange={(e) => setMinGPA(e.target.value)}
              placeholder="5.0"
              className="w-20 h-10"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Año mín:</span>
            <Input
              type="number"
              min="1"
              max="7"
              value={minYear}
              onChange={(e) => setMinYear(e.target.value)}
              placeholder="3"
              className="w-16 h-10"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4">
        <p className="text-sm text-muted-foreground">
          {filteredStudents.length} estudiante{filteredStudents.length !== 1 ? 's' : ''} encontrado{filteredStudents.length !== 1 ? 's' : ''}
        </p>
      </div>

      {filteredStudents.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.map((student) => (
            <div key={student.id} className="bg-card border border-border rounded-xl p-6 card-hover">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{student.university}</h3>
                    <p className="text-sm text-muted-foreground">{student.yearOfStudy}º año de carrera</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-4 text-sm">
                <span className="flex items-center gap-1 text-accent font-medium">
                  <Star className="w-4 h-4 fill-current" />
                  Promedio: {student.gpa.toFixed(1)}
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {student.bio}
              </p>

              <div className="flex flex-wrap gap-1 mb-4">
                {student.skills.slice(0, 3).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {student.skills.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{student.skills.length - 3}
                  </Badge>
                )}
              </div>

              <div className="flex gap-2 pt-4 border-t border-border">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="w-4 h-4 mr-1" />
                  Ver perfil
                </Button>
                <Button variant="gold" size="sm" className="flex-1">
                  <Send className="w-4 h-4 mr-1" />
                  Contactar
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-card border border-border rounded-xl">
          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-2">No se encontraron estudiantes</h3>
          <p className="text-sm text-muted-foreground">
            Intenta ajustar los filtros de búsqueda
          </p>
        </div>
      )}
    </DashboardLayout>
  );
}
