"use client";

import { useState } from 'react';
import { DashboardLayout } from '@/components/features/dashboard/DashboardLayout';
import { InternshipCard } from '@/components/features/internships/InternshipCard';
import { Input } from '@/components/ui/input';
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
  Filter,
  X
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

const practiceAreas = [
  'Todos',
  'Derecho Corporativo',
  'Litigios',
  'Derecho Laboral',
  'Propiedad Intelectual',
  'Derechos Humanos',
  'Derecho Tributario',
  'Derecho Ambiental',
];

const locations = ['Todas', 'Santiago, Chile', 'Valparaíso, Chile', 'Concepción, Chile'];
const modalities = ['Todas', 'presencial', 'remoto', 'mixto'];

export default function InternshipSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('Todos');
  const [selectedLocation, setSelectedLocation] = useState('Todas');
  const [selectedModality, setSelectedModality] = useState('Todas');
  const [savedInternships, setSavedInternships] = useState<string[]>([]);

  const filteredInternships = mockInternships.filter((internship) => {
    const matchesSearch = internship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      internship.firmName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      internship.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesArea = selectedArea === 'Todos' || internship.practiceArea === selectedArea;
    const matchesLocation = selectedLocation === 'Todas' || internship.location === selectedLocation;
    const matchesModality = selectedModality === 'Todas' || internship.modality === selectedModality;

    return matchesSearch && matchesArea && matchesLocation && matchesModality;
  });

  const toggleSave = (id: string) => {
    setSavedInternships((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const activeFilters = [
    selectedArea !== 'Todos' && selectedArea,
    selectedLocation !== 'Todas' && selectedLocation,
    selectedModality !== 'Todas' && selectedModality,
  ].filter(Boolean);

  const clearFilters = () => {
    setSelectedArea('Todos');
    setSelectedLocation('Todas');
    setSelectedModality('Todas');
    setSearchQuery('');
  };

  return (
    <DashboardLayout navItems={navItems} title="Buscar Pasantías">
      {/* Search and Filters */}
      <div className="bg-card border border-border rounded-xl p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Buscar por título, empresa o descripción..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Select value={selectedArea} onValueChange={setSelectedArea}>
              <SelectTrigger className="w-[180px] h-12">
                <SelectValue placeholder="Área legal" />
              </SelectTrigger>
              <SelectContent>
                {practiceAreas.map((area) => (
                  <SelectItem key={area} value={area}>{area}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-[180px] h-12">
                <SelectValue placeholder="Ubicación" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedModality} onValueChange={setSelectedModality}>
              <SelectTrigger className="w-[160px] h-12">
                <SelectValue placeholder="Modalidad" />
              </SelectTrigger>
              <SelectContent>
                {modalities.map((mod) => (
                  <SelectItem key={mod} value={mod}>
                    {mod === 'Todas' ? mod : mod.charAt(0).toUpperCase() + mod.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-border">
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Filter className="w-4 h-4" />
              Filtros activos:
            </span>
            {activeFilters.map((filter) => (
              <Badge key={filter as string} variant="secondary" className="gap-1">
                {filter}
              </Badge>
            ))}
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-destructive">
              <X className="w-4 h-4 mr-1" />
              Limpiar
            </Button>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="mb-4">
        <p className="text-sm text-muted-foreground">
          {filteredInternships.length} pasantía{filteredInternships.length !== 1 ? 's' : ''} encontrada{filteredInternships.length !== 1 ? 's' : ''}
        </p>
      </div>

      {filteredInternships.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredInternships.map((internship) => (
            <InternshipCard
              key={internship.id}
              internship={internship}
              isSaved={savedInternships.includes(internship.id)}
              onSave={() => toggleSave(internship.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-card border border-border rounded-xl">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-2">No se encontraron resultados</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Intenta ajustar tus filtros o buscar con otros términos
          </p>
          <Button variant="outline" onClick={clearFilters}>
            Limpiar filtros
          </Button>
        </div>
      )}
    </DashboardLayout>
  );
}
