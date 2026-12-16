import { type ReactNode } from 'react';
import { CodeBlock } from '@/components/ui/code-block';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export interface ComponentPreviewProps {
  name: string;
  description?: string;
  code: string;
  children: ReactNode;
  className?: string;
}

/** Reusable docs block: a live preview and its copyable source, in tabs. */
export function ComponentPreview({ name, description, code, children, className }: ComponentPreviewProps) {
  return (
    <div className={cn('rounded-lg border border-border bg-card', className)}>
      <div className="flex flex-col gap-0.5 border-b border-border px-5 py-3">
        <h3 className="font-semibold tracking-tight">{name}</h3>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      <Tabs defaultValue="preview">
        <div className="px-5 pt-4">
          <TabsList>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Código</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="preview">
          <div className="flex min-h-28 flex-wrap items-center gap-3 p-6">{children}</div>
        </TabsContent>
        <TabsContent value="code">
          <div className="p-4">
            <CodeBlock code={code} language="tsx" />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
