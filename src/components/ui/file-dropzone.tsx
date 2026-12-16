import { UploadCloud } from 'lucide-react';
import { useState, type DragEvent } from 'react';
import { cn } from '@/lib/utils';

export interface FileDropzoneProps {
  onFiles?: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  hint?: string;
  className?: string;
}

/** Reusable drag-and-drop file dropzone with a click-to-browse fallback. */
export function FileDropzone({ onFiles, accept, multiple = true, hint = 'PNG, JPG ou PDF até 10 MB', className }: FileDropzoneProps) {
  const [over, setOver] = useState(false);

  const handle = (list: FileList | null) => {
    if (list && list.length) onFiles?.(Array.from(list));
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    handle(e.dataTransfer.files);
  };

  return (
    <label
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={onDrop}
      className={cn(
        'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-10 text-center transition-colors',
        over ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-accent/40',
        className,
      )}
    >
      <span className={cn('grid size-11 place-items-center rounded-full transition-colors', over ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground')}>
        <UploadCloud className="size-5" />
      </span>
      <span className="text-sm font-medium">Arraste arquivos ou <span className="text-primary">clique para enviar</span></span>
      <span className="text-xs text-muted-foreground">{hint}</span>
      <input type="file" accept={accept} multiple={multiple} className="sr-only" onChange={(e) => handle(e.target.files)} />
    </label>
  );
}
