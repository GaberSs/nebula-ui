import { createColumnHelper } from '@tanstack/react-table';
import { Copy, MoreHorizontal, Pencil, Trash2, UserX } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Member, Status } from './data';

const col = createColumnHelper<Member>();

const STATUS_VARIANT: Record<Status, 'success' | 'warning' | 'destructive'> = {
  active: 'success',
  invited: 'warning',
  suspended: 'destructive',
};
const STATUS_LABEL: Record<Status, string> = { active: 'Ativo', invited: 'Convidado', suspended: 'Suspenso' };

const relative = (iso: string) => {
  const days = Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days <= 0) return 'hoje';
  if (days === 1) return 'ontem';
  if (days < 30) return `${days} d atrás`;
  return `${Math.round(days / 30)} m atrás`;
};

export const columns = [
  col.display({
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')}
        onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
        aria-label="Selecionar todos"
      />
    ),
    cell: ({ row }) => (
      <Checkbox checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} aria-label="Selecionar linha" />
    ),
    enableSorting: false,
  }),
  col.accessor('name', {
    header: 'Integrante',
    cell: (c) => {
      const m = c.row.original;
      const initials = m.name.split(' ').map((p) => p[0]).slice(0, 2).join('');
      return (
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-primary/50 text-xs font-semibold text-primary-foreground">
            {initials}
          </span>
          <div className="min-w-0">
            <div className="truncate font-medium text-foreground">{m.name}</div>
            <div className="truncate text-xs text-muted-foreground">{m.email}</div>
          </div>
        </div>
      );
    },
  }),
  col.accessor('role', {
    header: 'Papel',
    cell: (c) => <Badge variant={c.getValue() === 'Owner' ? 'default' : 'secondary'}>{c.getValue()}</Badge>,
  }),
  col.accessor('status', {
    header: 'Status',
    cell: (c) => <Badge variant={STATUS_VARIANT[c.getValue()]}>{STATUS_LABEL[c.getValue()]}</Badge>,
    filterFn: 'equals',
  }),
  col.accessor('mrr', {
    header: () => <div className="text-right">Contribuição</div>,
    cell: (c) => (
      <div className="text-right font-medium tabular-nums">
        {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(c.getValue())}
        <span className="text-muted-foreground">/mês</span>
      </div>
    ),
  }),
  col.accessor('lastSeen', {
    header: () => <div className="text-right">Visto</div>,
    cell: (c) => <div className="text-right text-muted-foreground tabular-nums">{relative(c.getValue())}</div>,
    sortingFn: 'datetime',
  }),
  col.display({
    id: 'actions',
    header: () => <span className="sr-only">Ações</span>,
    cell: (c) => {
      const m = c.row.original;
      return (
        <div className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="size-8" aria-label={`Ações para ${m.name}`}>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Ações</DropdownMenuLabel>
              <DropdownMenuItem onSelect={() => toast('Editando', { description: m.name })}>
                <Pencil /> Editar
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => { void navigator.clipboard?.writeText(m.email); toast.success('E-mail copiado', { description: m.email }); }}>
                <Copy /> Copiar e-mail
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => toast.warning('Integrante suspenso', { description: m.name })}>
                <UserX /> Suspender
              </DropdownMenuItem>
              <DropdownMenuItem destructive onSelect={() => toast.error('Integrante removido', { description: m.name })}>
                <Trash2 /> Remover
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  }),
];
