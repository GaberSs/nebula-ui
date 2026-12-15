import * as DialogPrimitive from '@radix-ui/react-dialog';
import { CreditCard, FileText, LayoutGrid, Moon, Sparkles, Sun, Table2, UserPlus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';

export function CommandPalette({ theme, onToggleTheme }: { theme: 'light' | 'dark'; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };
  const goto = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className="fixed left-1/2 top-[18%] z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-popover shadow-2xl backdrop-blur-xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
          aria-describedby={undefined}
        >
          <DialogPrimitive.Title className="sr-only">Paleta de comandos</DialogPrimitive.Title>
          <Command>
            <CommandInput placeholder="Digite um comando ou busque…" />
            <CommandList>
              <CommandEmpty>Nenhum resultado.</CommandEmpty>
              <CommandGroup heading="Navegação">
                <CommandItem onSelect={() => run(() => goto('componentes'))}><LayoutGrid /> Ir para Componentes</CommandItem>
                <CommandItem onSelect={() => run(() => goto('formularios'))}><FileText /> Ir para Formulários</CommandItem>
                <CommandItem onSelect={() => run(() => goto('data'))}><Table2 /> Ir para Data table</CommandItem>
              </CommandGroup>
              <CommandGroup heading="Ações">
                <CommandItem onSelect={() => run(() => toast.success('Convite enviado', { description: 'Um e-mail foi enviado ao novo integrante.' }))}>
                  <UserPlus /> Convidar integrante
                </CommandItem>
                <CommandItem onSelect={() => run(() => toast('Plano atualizado', { description: 'Mudanças entram no próximo ciclo.' }))}>
                  <CreditCard /> Atualizar plano
                </CommandItem>
                <CommandItem onSelect={() => run(onToggleTheme)}>
                  {theme === 'dark' ? <Sun /> : <Moon />} Alternar para tema {theme === 'dark' ? 'claro' : 'escuro'}
                </CommandItem>
              </CommandGroup>
              <CommandGroup heading="Sobre">
                <CommandItem onSelect={() => run(() => toast('Nebula UI', { description: 'Design system em React + Tailwind + Radix.' }))}>
                  <Sparkles /> Sobre o Nebula UI
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
