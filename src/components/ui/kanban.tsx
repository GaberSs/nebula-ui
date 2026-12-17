import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  pointerWithin,
  useDroppable,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export interface KanbanCard {
  id: string;
  title: string;
  tag?: string;
}
export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
}

function Card({ card, overlay }: { card: KanbanCard; overlay?: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: card.id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        'group flex items-start gap-2 rounded-lg border border-border bg-card p-3 text-sm shadow-sm',
        isDragging && 'opacity-40',
        overlay && 'rotate-2 shadow-xl ring-1 ring-ring',
      )}
    >
      <button
        className="mt-0.5 cursor-grab text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 active:cursor-grabbing"
        {...attributes}
        {...listeners}
        aria-label="Arrastar card"
      >
        <GripVertical className="size-4" />
      </button>
      <div className="flex-1">
        <p className="font-medium leading-snug">{card.title}</p>
        {card.tag && <Badge variant="secondary" className="mt-2">{card.tag}</Badge>}
      </div>
    </div>
  );
}

function Column({ column }: { column: KanbanColumn }) {
  const ids = useMemo(() => column.cards.map((c) => c.id), [column.cards]);
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex w-full flex-col gap-3 rounded-xl border border-border bg-muted/40 p-3 transition-colors',
        isOver && 'border-primary/50 bg-primary/5',
      )}
    >
      <div className="flex items-center justify-between px-1">
        <span className="text-sm font-semibold">{column.title}</span>
        <span className="text-xs text-muted-foreground">{column.cards.length}</span>
      </div>
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <div className="flex min-h-16 flex-col gap-2">
          {column.cards.map((c) => (
            <Card key={c.id} card={c} />
          ))}
          {column.cards.length === 0 && (
            <div className="grid flex-1 place-items-center rounded-lg border border-dashed border-border py-6 text-xs text-muted-foreground">
              Solte aqui
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
}

// Pointer-first collision so dropping onto an empty column is reliably detected;
// closestCorners is the fallback for the gaps between droppables.
const collisionDetection: CollisionDetection = (args) => {
  const hits = pointerWithin(args);
  return hits.length ? hits : closestCorners(args);
};

export function Kanban({ columns: initial }: { columns: KanbanColumn[] }) {
  const [columns, setColumns] = useState(initial);
  const [active, setActive] = useState<KanbanCard | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const findColumn = (cardId: string) => columns.find((col) => col.cards.some((c) => c.id === cardId));
  const findCard = (cardId: string) => columns.flatMap((c) => c.cards).find((c) => c.id === cardId) ?? null;

  const onDragStart = (e: DragStartEvent) => setActive(findCard(String(e.active.id)));

  const onDragEnd = (e: DragEndEvent) => {
    setActive(null);
    const { active, over } = e;
    if (!over) return;
    const from = findColumn(String(active.id));
    const to = findColumn(String(over.id)) ?? columns.find((c) => c.id === over.id);
    if (!from || !to) return;

    setColumns((cols) => {
      const next = cols.map((c) => ({ ...c, cards: [...c.cards] }));
      const fromCol = next.find((c) => c.id === from.id)!;
      const toCol = next.find((c) => c.id === to.id)!;
      const movingIdx = fromCol.cards.findIndex((c) => c.id === active.id);
      const [moving] = fromCol.cards.splice(movingIdx, 1);
      const overIdx = toCol.cards.findIndex((c) => c.id === over.id);
      toCol.cards.splice(overIdx >= 0 ? overIdx : toCol.cards.length, 0, moving);
      return next;
    });
  };

  return (
    <DndContext sensors={sensors} collisionDetection={collisionDetection} onDragStart={onDragStart} onDragEnd={onDragEnd}>
      <div className="grid gap-3 sm:grid-cols-3">
        {columns.map((col) => (
          <Column key={col.id} column={col} />
        ))}
      </div>
      <DragOverlay>{active ? <Card card={active} overlay /> : null}</DragOverlay>
    </DndContext>
  );
}
