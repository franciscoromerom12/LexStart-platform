"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Internship } from '@/types';
import { MapPin, Clock, Building2, Bookmark, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InternshipCardProps {
  internship: Internship;
  showActions?: boolean;
  isSaved?: boolean;
  onSave?: () => void;
  linkTo?: string;
}

export function InternshipCard({ 
  internship, 
  showActions = true, 
  isSaved = false, 
  onSave,
  linkTo
}: InternshipCardProps) {
  const modalityColors = {
    presencial: 'bg-blue-100 text-blue-700',
    remoto: 'bg-green-100 text-green-700',
    mixto: 'bg-purple-100 text-purple-700',
  };

  const daysUntilDeadline = Math.ceil(
    (new Date(internship.applicationDeadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="bg-card rounded-xl border border-border p-6 card-hover group">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Building2 className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {internship.title}
            </h3>
            <p className="text-sm text-muted-foreground">{internship.firmName}</p>
          </div>
        </div>
        {showActions && onSave && (
          <button 
            onClick={onSave}
            className={cn(
              "p-2 rounded-lg transition-colors",
              isSaved 
                ? "text-accent bg-accent/10" 
                : "text-muted-foreground hover:text-accent hover:bg-accent/10"
            )}
          >
            <Bookmark className={cn("w-5 h-5", isSaved && "fill-current")} />
          </button>
        )}
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {internship.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        <Badge variant="secondary" className="font-normal">
          {internship.practiceArea}
        </Badge>
        <Badge className={cn("font-normal", modalityColors[internship.modality])}>
          {internship.modality.charAt(0).toUpperCase() + internship.modality.slice(1)}
        </Badge>
        {internship.compensation && (
          <Badge variant="outline" className="font-normal text-accent border-accent/30">
            {internship.compensation}
          </Badge>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
        <span className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          {internship.location}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          {internship.duration}
        </span>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className={cn(
          "text-xs font-medium flex items-center gap-1",
          daysUntilDeadline <= 7 ? "text-destructive" : "text-muted-foreground"
        )}>
          <Calendar className="w-3.5 h-3.5" />
          {daysUntilDeadline > 0 
            ? `${daysUntilDeadline} días restantes` 
            : 'Fecha límite pasada'}
        </span>
        {showActions && (
          <Button variant="outline" size="sm" asChild>
            <Link href={linkTo || `/estudiante/pasantias/${internship.id}`}>
              Ver detalles
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
