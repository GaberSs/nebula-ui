import { ChevronRight, File, Folder, FolderOpen } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

interface TreeViewProps {
  data: TreeNode[];
  defaultExpanded?: string[];
  onSelect?: (id: string) => void;
  className?: string;
}

export function TreeView({ data, defaultExpanded = [], onSelect, className }: TreeViewProps) {
  const [open, setOpen] = useState<Set<string>>(new Set(defaultExpanded));
  const [active, setActive] = useState<string>();

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const render = (nodes: TreeNode[], depth: number) =>
    nodes.map((node) => {
      const hasChildren = !!node.children?.length;
      const isOpen = open.has(node.id);
      return (
        <li key={node.id}>
          <button
            type="button"
            onClick={() => {
              if (hasChildren) toggle(node.id);
              setActive(node.id);
              onSelect?.(node.id);
            }}
            style={{ paddingLeft: depth * 16 + 8 }}
            className={cn(
              'flex w-full items-center gap-1.5 rounded-md py-1.5 pr-2 text-sm outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
              active === node.id && 'bg-accent text-accent-foreground',
            )}
          >
            {hasChildren ? (
              <ChevronRight className={cn('size-3.5 shrink-0 text-muted-foreground transition-transform', isOpen && 'rotate-90')} />
            ) : (
              <span className="w-3.5 shrink-0" />
            )}
            {hasChildren ? (
              isOpen ? <FolderOpen className="size-4 shrink-0 text-primary" /> : <Folder className="size-4 shrink-0 text-primary" />
            ) : (
              <File className="size-4 shrink-0 text-muted-foreground" />
            )}
            <span className="truncate">{node.label}</span>
          </button>
          {hasChildren && isOpen && <ul>{render(node.children!, depth + 1)}</ul>}
        </li>
      );
    });

  return <ul className={cn('select-none', className)}>{render(data, 0)}</ul>;
}
