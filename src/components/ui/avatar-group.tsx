import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export interface AvatarGroupMember {
  name: string;
  src?: string;
}

interface AvatarGroupProps {
  members: AvatarGroupMember[];
  max?: number;
  className?: string;
}

const initials = (name: string) =>
  name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

export function AvatarGroup({ members, max = 4, className }: AvatarGroupProps) {
  const shown = members.slice(0, max);
  const extra = members.length - shown.length;
  return (
    <div className={cn('flex items-center -space-x-2.5', className)}>
      {shown.map((m) => (
        <Avatar key={m.name} className="size-9 ring-2 ring-background">
          {m.src && <AvatarImage src={m.src} alt={m.name} />}
          <AvatarFallback className="text-xs">{initials(m.name)}</AvatarFallback>
        </Avatar>
      ))}
      {extra > 0 && (
        <span className="grid size-9 place-items-center rounded-full bg-muted text-xs font-medium text-muted-foreground ring-2 ring-background">
          +{extra}
        </span>
      )}
    </div>
  );
}
