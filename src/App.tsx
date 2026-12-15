import { Bell, Command as CommandIcon, Info, Moon, Sparkles, Sun } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { DataTable } from '@/features/members/DataTable';
import { InviteForm } from '@/features/invite-form/InviteForm';
import { CommandPalette } from '@/features/command-palette/CommandPalette';
import { useTheme } from '@/hooks/useTheme';

/** Mac usa ⌘ (Command); demais sistemas usam Ctrl. */
const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const MOD_KEY = IS_MAC ? '⌘' : 'Ctrl';

function Section({ id, eyebrow, title, description, children }: { id: string; eyebrow: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8">
      <div className="mb-5">
        <span className="text-xs font-medium uppercase tracking-widest text-primary">{eyebrow}</span>
        <h2 className="mt-1 text-xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  );
}

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <TooltipProvider delayDuration={200}>
      <Toaster theme={theme} position="bottom-right" richColors closeButton />
      <CommandPalette theme={theme} onToggleTheme={toggle} />

      <div className="min-h-screen">
        {/* Hero */}
        <header className="aurora border-b border-border">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2 font-semibold">
              <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>
              Nebula UI
            </div>
            <div className="flex items-center gap-3">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}
                    className="hidden items-center gap-1 rounded-md border border-border bg-card px-2 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
                  >
                    {MOD_KEY}&nbsp;K
                  </button>
                </TooltipTrigger>
                <TooltipContent>Abrir paleta de comandos</TooltipContent>
              </Tooltip>
              <Sun className="size-4 text-muted-foreground" />
              <Switch checked={theme === 'dark'} onCheckedChange={toggle} aria-label="Alternar tema" />
              <Moon className="size-4 text-muted-foreground" />
            </div>
          </div>
          <div className="mx-auto max-w-5xl px-6 pb-16 pt-10">
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              Componentes acessíveis,<br />com uma identidade própria.
            </h1>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Um sistema de componentes em React + TypeScript sobre Tailwind, Radix e shadcn, com paleta de comandos,
              toasts e uma data table de verdade movida a TanStack Table e TanStack Query.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" asChild><a href="#data">Ver a data table</a></Button>
              <Button size="lg" variant="outline" onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}>
                <CommandIcon /> Abrir paleta <span className="font-mono text-muted-foreground">({MOD_KEY} K)</span>
              </Button>
            </div>
          </div>
        </header>

        <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16">
          {/* Components gallery */}
          <Section id="componentes" eyebrow="Biblioteca" title="Componentes" description="Variantes construídas com class-variance-authority e tokens de tema.">
            <div className="grid gap-5 md:grid-cols-2">
              <Card>
                <CardHeader><CardTitle>Botões</CardTitle><CardDescription>Seis variantes, quatro tamanhos.</CardDescription></CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  <Button>Primário</Button>
                  <Button variant="secondary">Secundário</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destrutivo</Button>
                  <Button variant="link">Link</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Badges</CardTitle><CardDescription>Estados semânticos.</CardDescription></CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  <Badge>Padrão</Badge>
                  <Badge variant="secondary">Secundário</Badge>
                  <Badge variant="success">Ativo</Badge>
                  <Badge variant="warning">Pendente</Badge>
                  <Badge variant="destructive">Erro</Badge>
                  <Badge variant="outline">Outline</Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Formulário</CardTitle><CardDescription>Input, select e switch.</CardDescription></CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <Input placeholder="seu@email.com" aria-label="E-mail" />
                  <Select defaultValue="editor">
                    <SelectTrigger aria-label="Papel"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="editor">Editor</SelectItem>
                      <SelectItem value="viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                  <label className="flex items-center justify-between text-sm">
                    Notificações por e-mail
                    <Switch defaultChecked aria-label="Notificações" />
                  </label>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Overlays & feedback</CardTitle><CardDescription>Dialog, tooltip, toasts e tabs.</CardDescription></CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild><Button variant="outline">Diálogo</Button></DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Convidar integrante</DialogTitle>
                          <DialogDescription>Envie um convite por e-mail para acessar o workspace.</DialogDescription>
                        </DialogHeader>
                        <Input placeholder="nome@empresa.com" aria-label="E-mail do convidado" />
                        <div className="mt-4 flex justify-end gap-2">
                          <DialogClose asChild><Button variant="ghost">Cancelar</Button></DialogClose>
                          <DialogClose asChild><Button onClick={() => toast.success('Convite enviado')}>Enviar convite</Button></DialogClose>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Tooltip>
                      <TooltipTrigger asChild><Button variant="secondary" size="icon" aria-label="Sobre"><Info /></Button></TooltipTrigger>
                      <TooltipContent>Tooltip acessível do Radix</TooltipContent>
                    </Tooltip>

                    <Button variant="secondary" onClick={() => toast.success('Salvo', { description: 'Tudo certo por aqui.' })}><Bell /> Toast</Button>
                  </div>

                  <Separator />

                  <Tabs defaultValue="semana">
                    <TabsList>
                      <TabsTrigger value="semana">Semana</TabsTrigger>
                      <TabsTrigger value="mes">Mês</TabsTrigger>
                      <TabsTrigger value="ano">Ano</TabsTrigger>
                    </TabsList>
                    <TabsContent value="semana" className="pt-3 text-sm text-muted-foreground">Resumo da semana.</TabsContent>
                    <TabsContent value="mes" className="pt-3 text-sm text-muted-foreground">Resumo do mês.</TabsContent>
                    <TabsContent value="ano" className="pt-3 text-sm text-muted-foreground">Resumo do ano.</TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader><CardTitle>Avatares</CardTitle><CardDescription>Com fallback em gradiente e empilhamento.</CardDescription></CardHeader>
                <CardContent>
                  <div className="flex -space-x-2">
                    {['AB', 'CD', 'EF', 'GH', 'IJ'].map((i) => (
                      <Avatar key={i} className="ring-2 ring-card"><AvatarFallback>{i}</AvatarFallback></Avatar>
                    ))}
                    <span className="grid size-9 place-items-center rounded-full bg-muted text-xs font-medium text-muted-foreground ring-2 ring-card">+12</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </Section>

          {/* Form with validation */}
          <Section id="formularios" eyebrow="Formulários" title="Formulário com validação" description="react-hook-form + zod: validação por campo, mensagens de erro acessíveis e estado de envio.">
            <Card>
              <CardContent className="pt-5">
                <InviteForm />
              </CardContent>
            </Card>
          </Section>

          {/* Data table */}
          <Section id="data" eyebrow="Em ação" title="Data table" description="Busca, ordenação, filtro por status, ações por linha e paginação — com carregamento assíncrono via TanStack Query.">
            <DataTable />
          </Section>
        </main>

        <footer className="border-t border-border">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-6 py-6 text-sm text-muted-foreground">
            <span>Nebula UI — React · TypeScript · Tailwind · Radix · TanStack</span>
            <span className="font-mono">Pressione {MOD_KEY} K</span>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
