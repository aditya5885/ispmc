import React from 'react';
import {
  ClipboardList,
  Building,
  Wind,
  Flame,
  Droplets,
  ShieldAlert,
  HardHat,
  ArrowUpRight,
  ShieldCheck,
  Users,
  Clock,
  FileText,
  Headphones,
  Building2,
  Home,
  Factory,
  HeartPulse,
  Hotel,
  GraduationCap,
  Landmark,
} from 'lucide-react';

interface IconRendererProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

export const IconRenderer: React.FC<IconRendererProps> = ({
  name,
  className = 'w-8 h-8 text-[#C8921A]',
  strokeWidth = 1.6,
}) => {
  const props = { className, strokeWidth, 'aria-hidden': true as const };

  switch (name) {
    case 'clipboard-list':
      return <ClipboardList {...props} />;
    case 'building':
      return <Building {...props} />;
    case 'wind':
      return <Wind {...props} />;
    case 'flame':
      return <Flame {...props} />;
    case 'droplets':
      return <Droplets {...props} />;
    case 'shield-alert':
      return <ShieldAlert {...props} />;
    case 'hard-hat':
      return <HardHat {...props} />;
    case 'arrow-up-right':
      return <ArrowUpRight {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'file-text':
      return <FileText {...props} />;
    case 'headphones':
      return <Headphones {...props} />;
    case 'building-2':
      return <Building2 {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'factory':
      return <Factory {...props} />;
    case 'heart-pulse':
      return <HeartPulse {...props} />;
    case 'hotel':
      return <Hotel {...props} />;
    case 'graduation-cap':
      return <GraduationCap {...props} />;
    case 'landmark':
      return <Landmark {...props} />;
    default:
      return <Building {...props} />;
  }
};

