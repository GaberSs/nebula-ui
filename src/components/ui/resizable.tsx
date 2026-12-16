import { GripVertical } from 'lucide-react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { cn } from '@/lib/utils';

export const ResizablePanelGroup = ({ className, ...props }: React.ComponentProps<typeof PanelGroup>) => (
  <PanelGroup className={cn('flex size-full data-[panel-group-direction=vertical]:flex-col', className)} {...props} />
);

export const ResizablePanel = Panel;

export function ResizableHandle({ withHandle, className, ...props }: React.ComponentProps<typeof PanelResizeHandle> & { withHandle?: boolean }) {
  return (
    <PanelResizeHandle
      className={cn(
        'relative flex w-px items-center justify-center bg-border outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring data-[resize-handle-state=hover]:bg-primary data-[resize-handle-state=drag]:bg-primary',
        'data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full',
        className,
      )}
      {...props}
    >
      {withHandle && (
        <span className="z-10 grid h-6 w-3.5 place-items-center rounded-sm border border-border bg-card text-muted-foreground">
          <GripVertical className="size-3" />
        </span>
      )}
    </PanelResizeHandle>
  );
}
