import { lazy, Suspense, useState } from 'react';
import { Bell, Info, Moon, Sparkles, Sun } from 'lucide-react';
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
import { NumberInput } from '@/components/ui/number-input';
import { DatePicker } from '@/components/ui/date-picker';
import { Calendar } from '@/components/ui/calendar';
import { Label } from '@/components/ui/label';
import { Alert } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Spinner } from '@/components/ui/spinner';
import { StatCard } from '@/components/ui/stat-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Rating } from '@/components/ui/rating';
import { PinInput } from '@/components/ui/pin-input';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Pagination } from '@/components/ui/pagination';
import { Kbd } from '@/components/ui/kbd';
import { Timeline } from '@/components/ui/timeline';
import { ProgressRing } from '@/components/ui/progress-ring';
import { CodeBlock } from '@/components/ui/code-block';
import { Combobox } from '@/components/ui/combobox';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { Stepper } from '@/components/ui/stepper';
import { TagInput } from '@/components/ui/tag-input';
import { Navbar } from '@/components/ui/navbar';
import { Toggle } from '@/components/ui/toggle';
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuTrigger } from '@/components/ui/context-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Banner } from '@/components/ui/banner';
import { DescriptionList } from '@/components/ui/description-list';
import { FileDropzone } from '@/components/ui/file-dropzone';
import { ComponentPreview } from '@/components/ui/component-preview';
import { PageNav } from '@/components/ui/page-nav';
import { Carousel } from '@/components/ui/carousel';
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from '@/components/ui/menubar';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@/components/ui/navigation-menu';
import { AvatarGroup } from '@/components/ui/avatar-group';
import { TreeView } from '@/components/ui/tree-view';
import { ColorTokens, RadiusScale, SpacingScale } from '@/components/ui/token-swatches';
import { AccentSwitcher } from '@/components/ui/accent-switcher';
import { LazyMount } from '@/components/ui/lazy-mount';

const ChartsGrid = lazy(() => import('@/features/charts/ChartsGrid'));
const DataTable = lazy(() => import('@/features/members/DataTable').then((m) => ({ default: m.DataTable })));
const Kanban = lazy(() => import('@/components/ui/kanban').then((m) => ({ default: m.Kanban })));

function BlockFallback({ className = 'h-64' }: { className?: string }) {
  return <div className={`w-full animate-pulse rounded-xl border border-border bg-muted/40 ${className}`} />;
}

const NAV_ITEMS = [
  { id: 'metricas', label: 'Métricas' },
  { id: 'componentes', label: 'Componentes' },
  { id: 'graficos', label: 'Gráficos' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'entradas', label: 'Entradas' },
  { id: 'fluxo', label: 'Navegação & fluxo' },
  { id: 'controles', label: 'Controles' },
  { id: 'overlays', label: 'Overlays' },
  { id: 'exibicao', label: 'Exibição' },
  { id: 'mais', label: 'Mais' },
  { id: 'blocos', label: 'Blocos grandes' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'docs', label: 'Documentação' },
  { id: 'formularios', label: 'Formulários' },
  { id: 'faq', label: 'FAQ' },
  { id: 'data', label: 'Data table' },
];
import { Bold, Copy, Italic, Pencil, Trash2 as Trash, Underline, UploadCloud } from 'lucide-react';
import type { DateRange } from 'react-day-picker';
import { AlignLeft, AlignCenter, AlignRight, Inbox, PanelRight, Trash2, TrendingUp, Users, Wallet } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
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
  const [seats, setSeats] = useState(5);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [calDate, setCalDate] = useState<Date | undefined>(new Date());
  const [volume, setVolume] = useState([60]);
  const [plan, setPlan] = useState('pro');
  const [align, setAlign] = useState('left');
  const [stars, setStars] = useState(4);
  const [pin, setPin] = useState('');
  const [page, setPage] = useState(6);
  const [country, setCountry] = useState('br');
  const [range, setRange] = useState<DateRange | undefined>();
  const [step, setStep] = useState(1);
  const [tags, setTags] = useState(['react', 'typescript', 'tailwind']);

  const uploadToast = () => {
    const upload = new Promise((resolve) => setTimeout(resolve, 1800));
    toast.promise(upload, { loading: 'Enviando arquivo…', success: 'Upload concluído', error: 'Falha no upload' });
  };

  const undoToast = () => {
    toast('Integrante removido', {
      description: 'Ana Souza foi removida.',
      action: { label: 'Desfazer', onClick: () => toast.success('Remoção desfeita') },
    });
  };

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
              <AccentSwitcher className="mr-1" />
              <Separator orientation="vertical" className="hidden h-5 sm:block" />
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
                Abrir paleta <span className="font-mono text-muted-foreground">({MOD_KEY} K)</span>
              </Button>
            </div>
          </div>
        </header>

        <div className="mx-auto flex max-w-6xl gap-10 px-6 py-16">
          <aside className="hidden w-48 shrink-0 lg:block">
            <div className="sticky top-8"><PageNav items={NAV_ITEMS} /></div>
          </aside>
          <main className="flex min-w-0 flex-1 flex-col gap-16 scroll-mt-8">
          {/* KPI cards */}
          <Section id="metricas" eyebrow="Visão geral" title="Métricas" description="Cards de indicador reutilizáveis, com chip de tendência.">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Receita recorrente" value="$12.4k" delta={12.4} hint="vs. mês anterior" icon={<Wallet />} trend={[8, 9, 8.5, 10, 11, 10.5, 12.4]} />
              <StatCard label="Integrantes" value="48" delta={6.2} hint="4 novos esta semana" icon={<Users />} trend={[40, 41, 43, 42, 45, 47, 48]} />
              <StatCard label="Ativação" value="73%" delta={-3.1} hint="meta: 80%" icon={<TrendingUp />} trend={[78, 76, 77, 75, 74, 75, 73]} />
              <StatCard label="Churn" value="1.8%" delta={-0.4} hint="abaixo do limite" icon={<TrendingUp />} trend={[2.4, 2.2, 2.3, 2.0, 1.9, 2.0, 1.8]} />
            </div>
          </Section>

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

          {/* Charts */}
          <Section id="graficos" eyebrow="Dados" title="Gráficos" description="Componentes de gráfico reutilizáveis (área, barras, donut) que herdam as cores do tema.">
            <LazyMount minHeight={360} fallback={<div className="grid gap-5 lg:grid-cols-2"><BlockFallback /><BlockFallback /><BlockFallback /><BlockFallback /></div>}>
            <div className="grid gap-5 lg:grid-cols-2">
              <Suspense fallback={<><BlockFallback /><BlockFallback /><BlockFallback /></>}>
                <ChartsGrid />
              </Suspense>
              <Card>
                <CardHeader><CardTitle className="text-base">Por que reutilizável</CardTitle><CardDescription>Um dado, três formas.</CardDescription></CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Cada gráfico recebe só <code className="rounded bg-muted px-1 py-0.5 text-xs">data</code> e as chaves dos eixos — as cores, a grade, os eixos e o tooltip
                  já vêm do tema. Trocar o tema claro/escuro reestiliza todos sem mexer em nenhum deles.
                </CardContent>
              </Card>
            </div>
            </LazyMount>
          </Section>

          {/* Feedback */}
          <Section id="feedback" eyebrow="Feedback" title="Alertas, progresso e estados" description="Comunicação de estado reutilizável: alertas, barras de progresso, spinner e empty state.">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <Alert variant="info" title="Dica">Use ⌘K para abrir a paleta de comandos.</Alert>
                <Alert variant="success" title="Pagamento confirmado">Seu plano foi atualizado.</Alert>
                <Alert variant="warning" title="Uso próximo do limite">Você usou 92% dos assentos.</Alert>
                <Alert variant="destructive" title="Falha ao sincronizar">Tentaremos novamente em instantes.</Alert>
              </div>
              <div className="flex flex-col gap-5">
                <Card>
                  <CardContent className="flex flex-col gap-4 pt-5">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-sm"><span>Armazenamento</span><span className="text-muted-foreground tabular-nums">73%</span></div>
                      <Progress value={73} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-sm"><span>Assentos</span><span className="text-muted-foreground tabular-nums">92%</span></div>
                      <Progress value={92} tone="warning" />
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground"><Spinner /> Sincronizando…</div>
                    <Separator />
                    <Button variant="outline" size="sm" className="self-start" onClick={undoToast}><Trash2 /> Remover com desfazer</Button>
                  </CardContent>
                </Card>
                <EmptyState
                  icon={<Inbox />}
                  title="Nenhuma notificação"
                  description="Quando algo acontecer, aparece aqui."
                  action={<Button variant="outline" size="sm">Atualizar</Button>}
                />
              </div>
            </div>
          </Section>

          {/* Advanced inputs */}
          <Section id="entradas" eyebrow="Entradas" title="Numérico, data e calendário" description="Controles reutilizáveis: input numérico com steppers, date picker e calendário inline.">
            <div className="grid gap-5 md:grid-cols-2">
              <Card>
                <CardHeader><CardTitle className="text-base">Input numérico</CardTitle><CardDescription>Steppers, limites e sufixo.</CardDescription></CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <Label>Assentos no plano</Label>
                    <NumberInput value={seats} onChange={setSeats} min={1} max={100} className="w-40" />
                    <span className="text-xs text-muted-foreground">Entre 1 e 100 · atual: {seats}</span>
                  </div>
                  <Separator />
                  <div className="flex flex-col gap-1.5">
                    <Label>Meta de uso</Label>
                    <NumberInput value={80} onChange={() => {}} min={0} max={100} step={5} suffix="%" className="w-40" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="text-base">Seletor de data</CardTitle><CardDescription>Popover + calendário, localizado em pt-BR.</CardDescription></CardHeader>
                <CardContent className="flex flex-col gap-2">
                  <Label>Data de início</Label>
                  <DatePicker value={date} onChange={setDate} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="text-base">Combobox</CardTitle><CardDescription>Select com busca (autocomplete).</CardDescription></CardHeader>
                <CardContent className="flex flex-col gap-2">
                  <Label>País</Label>
                  <Combobox
                    value={country}
                    onChange={setCountry}
                    options={[
                      { value: 'br', label: 'Brasil' }, { value: 'pt', label: 'Portugal' }, { value: 'us', label: 'Estados Unidos' },
                      { value: 'es', label: 'Espanha' }, { value: 'de', label: 'Alemanha' }, { value: 'jp', label: 'Japão' },
                    ]}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="text-base">Período (date range)</CardTitle><CardDescription>Calendário de dois meses em popover.</CardDescription></CardHeader>
                <CardContent className="flex flex-col gap-2">
                  <Label>Intervalo</Label>
                  <DateRangePicker value={range} onChange={setRange} />
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader><CardTitle className="text-base">Calendário inline</CardTitle><CardDescription>O mesmo componente, embutido.</CardDescription></CardHeader>
                <CardContent className="flex justify-center">
                  <Calendar mode="single" selected={calDate} onSelect={setCalDate} />
                </CardContent>
              </Card>
            </div>
          </Section>

          {/* Navigation & flow */}
          <Section id="fluxo" eyebrow="Navegação & fluxo" title="Navbar, stepper, tags e upload" description="Shell de navegação responsivo, indicador de etapas, entrada de tags e toast de progresso.">
            <div className="flex flex-col gap-5">
              <Navbar
                brand="Nebula"
                items={[{ label: 'Painel', href: '#', active: true }, { label: 'Integrantes', href: '#' }, { label: 'Faturamento', href: '#' }, { label: 'Ajustes', href: '#' }]}
                actions={<Button size="sm">Convidar</Button>}
              />
              <div className="grid gap-5 md:grid-cols-2">
                <Card>
                  <CardHeader><CardTitle className="text-base">Stepper</CardTitle><CardDescription>Fluxo de várias etapas.</CardDescription></CardHeader>
                  <CardContent className="flex flex-col gap-5">
                    <Stepper steps={['Conta', 'Perfil', 'Plano', 'Pronto']} current={step} />
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>Voltar</Button>
                      <Button size="sm" onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={step === 3}>Avançar</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Tags & upload</CardTitle><CardDescription>Entrada de tags e toast de progresso.</CardDescription></CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5"><Label>Tecnologias</Label><TagInput value={tags} onChange={setTags} /></div>
                    <Button variant="outline" size="sm" className="self-start" onClick={uploadToast}><UploadCloud /> Enviar arquivo</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Section>

          {/* More inputs */}
          <Section id="controles" eyebrow="Controles" title="Slider, opções, avaliação e PIN" description="Mais entradas reutilizáveis: slider, radio group, segmented control, estrelas e código de verificação.">
            <div className="grid gap-5 md:grid-cols-2">
              <Card>
                <CardHeader><CardTitle className="text-base">Slider</CardTitle><CardDescription>Volume: {volume[0]}%</CardDescription></CardHeader>
                <CardContent><Slider value={volume} onValueChange={setVolume} max={100} step={1} /></CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Segmented control</CardTitle><CardDescription>Alinhamento: {align}</CardDescription></CardHeader>
                <CardContent>
                  <ToggleGroup type="single" value={align} onValueChange={(v) => v && setAlign(v)}>
                    <ToggleGroupItem value="left" aria-label="Esquerda"><AlignLeft /></ToggleGroupItem>
                    <ToggleGroupItem value="center" aria-label="Centro"><AlignCenter /></ToggleGroupItem>
                    <ToggleGroupItem value="right" aria-label="Direita"><AlignRight /></ToggleGroupItem>
                  </ToggleGroup>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Radio group</CardTitle><CardDescription>Plano selecionado: {plan}</CardDescription></CardHeader>
                <CardContent>
                  <RadioGroup value={plan} onValueChange={setPlan}>
                    {[['free', 'Grátis'], ['pro', 'Pro'], ['team', 'Time']].map(([v, l]) => (
                      <label key={v} className="flex items-center gap-2.5 text-sm"><RadioGroupItem value={v} /> {l}</label>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Avaliação & PIN</CardTitle><CardDescription>Estrelas e código de verificação.</CardDescription></CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5"><Label>Avaliação ({stars}/5)</Label><Rating value={stars} onChange={setStars} /></div>
                  <div className="flex flex-col gap-1.5"><Label>Código de verificação</Label><PinInput value={pin} onChange={setPin} length={6} /></div>
                </CardContent>
              </Card>
            </div>
          </Section>

          {/* Overlays */}
          <Section id="overlays" eyebrow="Overlays" title="Hover card, confirmação e drawer" description="Camadas reutilizáveis: hover card, diálogo de confirmação, sheet lateral e collapsible.">
            <Card>
              <CardContent className="flex flex-wrap items-center gap-3 pt-5">
                <HoverCard>
                  <HoverCardTrigger asChild><Button variant="outline">Hover card</Button></HoverCardTrigger>
                  <HoverCardContent>
                    <div className="flex items-center gap-3">
                      <Avatar><AvatarFallback>NB</AvatarFallback></Avatar>
                      <div><p className="text-sm font-medium">Nebula UI</p><p className="text-xs text-muted-foreground">28 componentes reutilizáveis</p></div>
                    </div>
                  </HoverCardContent>
                </HoverCard>

                <AlertDialog>
                  <AlertDialogTrigger asChild><Button variant="destructive">Excluir conta</Button></AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
                      <AlertDialogDescription>Esta ação não pode ser desfeita. Sua conta e seus dados serão removidos.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction destructive onClick={() => toast.error('Conta excluída')}>Excluir</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <Sheet>
                  <SheetTrigger asChild><Button variant="outline"><PanelRight /> Abrir drawer</Button></SheetTrigger>
                  <SheetContent side="right">
                    <SheetHeader>
                      <SheetTitle>Detalhes</SheetTitle>
                      <SheetDescription>Um painel lateral para edição e detalhes.</SheetDescription>
                    </SheetHeader>
                    <Separator />
                    <p className="text-sm text-muted-foreground">Conteúdo do drawer. Fecha no X, no Esc ou clicando fora.</p>
                    <SheetClose asChild><Button className="mt-auto">Concluir</Button></SheetClose>
                  </SheetContent>
                </Sheet>
              </CardContent>
            </Card>
          </Section>

          {/* Display & navigation */}
          <Section id="exibicao" eyebrow="Exibição" title="Navegação, feed e código" description="Breadcrumb, paginação, timeline, atalhos de teclado, anel de progresso e bloco de código.">
            <div className="grid gap-5 md:grid-cols-2">
              <Card>
                <CardHeader><CardTitle className="text-base">Navegação</CardTitle><CardDescription>Breadcrumb, paginação e teclas.</CardDescription></CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <Breadcrumb items={[{ label: 'Início', href: '#' }, { label: 'Integrantes', href: '#' }, { label: 'Ana Souza' }]} />
                  <Pagination page={page} pageCount={20} onPageChange={setPage} />
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">Salvar: <Kbd>{MOD_KEY}</Kbd> <Kbd>S</Kbd></div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Atividade & progresso</CardTitle><CardDescription>Timeline e anel de progresso.</CardDescription></CardHeader>
                <CardContent className="flex items-start justify-between gap-4">
                  <Timeline items={[
                    { title: 'Conta criada', time: '09:12', tone: 'success' },
                    { title: 'Convite enviado', time: '10:03', tone: 'primary' },
                    { title: 'Plano atualizado', time: '11:20', tone: 'warning', description: 'Pro → Time' },
                  ]} />
                  <ProgressRing value={73} />
                </CardContent>
              </Card>
              <Card className="md:col-span-2">
                <CardHeader><CardTitle className="text-base">Bloco de código</CardTitle><CardDescription>Com botão de copiar.</CardDescription></CardHeader>
                <CardContent>
                  <CodeBlock language="tsx" code={`import { Button } from '@/components/ui/button';\n\nexport function Save() {\n  return <Button>Salvar alterações</Button>;\n}`} />
                </CardContent>
              </Card>
            </div>
          </Section>

          {/* More components */}
          <Section id="mais" eyebrow="Mais" title="Toggle, menu de contexto, scroll e upload" description="Banner, toggles de formatação, menu de clique direito, área com rolagem, lista de detalhes e dropzone.">
            <div className="flex flex-col gap-5">
              <Banner variant="primary" dismissible action={<Button variant="secondary" size="sm">Ver novidades</Button>}>
                <b>Novo:</b> 55 componentes reutilizáveis já disponíveis.
              </Banner>
              <div className="grid gap-5 md:grid-cols-2">
                <Card>
                  <CardHeader><CardTitle className="text-base">Toggles & menu de contexto</CardTitle><CardDescription>Formatação e clique direito.</CardDescription></CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex gap-1">
                      <Toggle variant="outline" aria-label="Negrito"><Bold /></Toggle>
                      <Toggle variant="outline" aria-label="Itálico"><Italic /></Toggle>
                      <Toggle variant="outline" aria-label="Sublinhado"><Underline /></Toggle>
                    </div>
                    <ContextMenu>
                      <ContextMenuTrigger className="grid h-24 place-items-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
                        Clique com o botão direito aqui
                      </ContextMenuTrigger>
                      <ContextMenuContent>
                        <ContextMenuLabel>Ações</ContextMenuLabel>
                        <ContextMenuItem onSelect={() => toast('Editar')}><Pencil /> Editar</ContextMenuItem>
                        <ContextMenuItem onSelect={() => toast.success('Copiado')}><Copy /> Duplicar</ContextMenuItem>
                        <ContextMenuSeparator />
                        <ContextMenuItem destructive onSelect={() => toast.error('Removido')}><Trash /> Remover</ContextMenuItem>
                      </ContextMenuContent>
                    </ContextMenu>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Scroll area & detalhes</CardTitle><CardDescription>Rolagem estilizada e lista de atributos.</CardDescription></CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <ScrollArea className="h-28 rounded-md border border-border p-3">
                      <div className="flex flex-col gap-2 text-sm">
                        {Array.from({ length: 12 }).map((_, i) => <div key={i}>Item da lista nº {i + 1}</div>)}
                      </div>
                    </ScrollArea>
                    <DescriptionList items={[
                      { term: 'Plano', value: 'Pro' },
                      { term: 'Assentos', value: '12 de 20' },
                      { term: 'Renovação', value: '14/01/2027' },
                    ]} />
                  </CardContent>
                </Card>
                <Card className="md:col-span-2">
                  <CardHeader><CardTitle className="text-base">Dropzone</CardTitle><CardDescription>Arrastar e soltar ou clicar para enviar.</CardDescription></CardHeader>
                  <CardContent>
                    <FileDropzone onFiles={(f) => toast.success(`${f.length} arquivo(s) selecionado(s)`)} />
                  </CardContent>
                </Card>
              </div>
            </div>
          </Section>

          {/* Big blocks */}
          <Section id="blocos" eyebrow="Blocos grandes" title="Carousel, menubar e painéis" description="Componentes maiores: carrossel com embla, barra de menus e painéis redimensionáveis.">
            <div className="flex flex-col gap-5">
              <Card>
                <CardHeader><CardTitle className="text-base">Carousel</CardTitle><CardDescription>Arraste ou use as setas; indicadores de posição.</CardDescription></CardHeader>
                <CardContent>
                  <Carousel>
                    {['Analytics', 'Faturamento', 'Equipe', 'Integrações', 'Segurança', 'Relatórios'].map((t, i) => (
                      <div key={t} className="flex h-28 flex-col justify-between rounded-lg border border-border bg-gradient-to-br from-primary/10 to-transparent p-4">
                        <span className="text-xs text-muted-foreground">Módulo {i + 1}</span>
                        <span className="text-lg font-semibold">{t}</span>
                      </div>
                    ))}
                  </Carousel>
                </CardContent>
              </Card>
              <div className="grid gap-5 lg:grid-cols-2">
                <Card>
                  <CardHeader><CardTitle className="text-base">Menubar</CardTitle><CardDescription>Barra de menus de aplicativo.</CardDescription></CardHeader>
                  <CardContent>
                    <Menubar>
                      <MenubarMenu>
                        <MenubarTrigger>Arquivo</MenubarTrigger>
                        <MenubarContent>
                          <MenubarItem>Novo <MenubarShortcut>{MOD_KEY} N</MenubarShortcut></MenubarItem>
                          <MenubarItem>Abrir <MenubarShortcut>{MOD_KEY} O</MenubarShortcut></MenubarItem>
                          <MenubarSeparator />
                          <MenubarItem>Salvar <MenubarShortcut>{MOD_KEY} S</MenubarShortcut></MenubarItem>
                        </MenubarContent>
                      </MenubarMenu>
                      <MenubarMenu>
                        <MenubarTrigger>Editar</MenubarTrigger>
                        <MenubarContent>
                          <MenubarItem>Desfazer</MenubarItem>
                          <MenubarItem>Refazer</MenubarItem>
                        </MenubarContent>
                      </MenubarMenu>
                      <MenubarMenu>
                        <MenubarTrigger>Ver</MenubarTrigger>
                        <MenubarContent>
                          <MenubarItem>Zoom +</MenubarItem>
                          <MenubarItem>Zoom −</MenubarItem>
                        </MenubarContent>
                      </MenubarMenu>
                    </Menubar>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Painéis redimensionáveis</CardTitle><CardDescription>Arraste a alça para redimensionar.</CardDescription></CardHeader>
                  <CardContent>
                    <ResizablePanelGroup direction="horizontal" className="h-32 rounded-lg border border-border">
                      <ResizablePanel defaultSize={40} minSize={20}>
                        <div className="grid h-full place-items-center text-sm text-muted-foreground">Lateral</div>
                      </ResizablePanel>
                      <ResizableHandle withHandle />
                      <ResizablePanel defaultSize={60} minSize={30}>
                        <div className="grid h-full place-items-center text-sm text-muted-foreground">Conteúdo</div>
                      </ResizablePanel>
                    </ResizablePanelGroup>
                  </CardContent>
                </Card>
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                <Card>
                  <CardHeader><CardTitle className="text-base">Popover</CardTitle><CardDescription>Painel flutuante ancorado num gatilho.</CardDescription></CardHeader>
                  <CardContent>
                    <Popover>
                      <PopoverTrigger asChild><Button variant="outline">Ajustar largura</Button></PopoverTrigger>
                      <PopoverContent>
                        <div className="grid gap-3">
                          <div><p className="text-sm font-medium">Dimensões</p><p className="text-xs text-muted-foreground">Defina a largura do container.</p></div>
                          <div className="flex items-center justify-between gap-3">
                            <Label htmlFor="pw" className="text-xs">Largura</Label>
                            <Input id="pw" defaultValue="320px" className="h-8 w-28" />
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Drawer</CardTitle><CardDescription>Gaveta inferior com arraste (vaul).</CardDescription></CardHeader>
                  <CardContent>
                    <Drawer>
                      <DrawerTrigger asChild><Button>Abrir gaveta</Button></DrawerTrigger>
                      <DrawerContent>
                        <DrawerHeader>
                          <DrawerTitle>Confirmar ação</DrawerTitle>
                          <DrawerDescription>Arraste para baixo ou use o botão para fechar.</DrawerDescription>
                        </DrawerHeader>
                        <DrawerFooter>
                          <Button onClick={() => toast.success('Confirmado')}>Confirmar</Button>
                          <DrawerClose asChild><Button variant="outline">Cancelar</Button></DrawerClose>
                        </DrawerFooter>
                      </DrawerContent>
                    </Drawer>
                  </CardContent>
                </Card>
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                <Card>
                  <CardHeader><CardTitle className="text-base">Navigation menu</CardTitle><CardDescription>Barra de navegação com submenu.</CardDescription></CardHeader>
                  <CardContent className="min-h-[9rem]">
                    <NavigationMenu>
                      <NavigationMenuList>
                        <NavigationMenuItem>
                          <NavigationMenuTrigger>Produtos</NavigationMenuTrigger>
                          <NavigationMenuContent>
                            <ul className="grid w-72 gap-1">
                              {[['Analytics', 'Métricas em tempo real'], ['Automação', 'Fluxos sem código'], ['Relatórios', 'Exportáveis e agendados']].map(([t, d]) => (
                                <li key={t}>
                                  <NavigationMenuLink className="block rounded-md p-3 transition-colors hover:bg-accent">
                                    <p className="text-sm font-medium">{t}</p>
                                    <p className="text-xs text-muted-foreground">{d}</p>
                                  </NavigationMenuLink>
                                </li>
                              ))}
                            </ul>
                          </NavigationMenuContent>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                          <NavigationMenuLink className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent">Preços</NavigationMenuLink>
                        </NavigationMenuItem>
                      </NavigationMenuList>
                    </NavigationMenu>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Avatar group</CardTitle><CardDescription>Pilha de avatares com excedente.</CardDescription></CardHeader>
                  <CardContent className="flex items-center">
                    <AvatarGroup
                      max={4}
                      members={[{ name: 'Ana Lima' }, { name: 'Bruno Sá' }, { name: 'Caio Reis' }, { name: 'Duda Melo' }, { name: 'Edu Nunes' }, { name: 'Fê Rocha' }]}
                    />
                  </CardContent>
                </Card>
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                <Card>
                  <CardHeader><CardTitle className="text-base">Tree view</CardTitle><CardDescription>Árvore de arquivos com expandir/colapsar.</CardDescription></CardHeader>
                  <CardContent>
                    <TreeView
                      defaultExpanded={['src', 'ui']}
                      data={[
                        { id: 'src', label: 'src', children: [
                          { id: 'ui', label: 'components/ui', children: [
                            { id: 'button', label: 'button.tsx' },
                            { id: 'card', label: 'card.tsx' },
                            { id: 'tree', label: 'tree-view.tsx' },
                          ]},
                          { id: 'app', label: 'App.tsx' },
                          { id: 'css', label: 'index.css' },
                        ]},
                        { id: 'pkg', label: 'package.json' },
                      ]}
                    />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Toasts</CardTitle><CardDescription>Variantes de notificação (sonner).</CardDescription></CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => toast('Evento registrado', { description: 'Hoje às 13:45' })}>Padrão</Button>
                    <Button variant="outline" size="sm" onClick={() => toast.success('Salvo com sucesso')}>Sucesso</Button>
                    <Button variant="outline" size="sm" onClick={() => toast.error('Algo deu errado')}>Erro</Button>
                    <Button variant="outline" size="sm" onClick={() => toast('Convite enviado', { action: { label: 'Desfazer', onClick: () => toast('Desfeito') } })}>Com ação</Button>
                    <Button variant="outline" size="sm" onClick={() => toast.promise(new Promise((r) => setTimeout(r, 1200)), { loading: 'Processando…', success: 'Concluído', error: 'Falhou' })}>Promise</Button>
                  </CardContent>
                </Card>
              </div>
              <Card>
                <CardHeader><CardTitle className="text-base">Kanban</CardTitle><CardDescription>Arraste os cards entre colunas (@dnd-kit).</CardDescription></CardHeader>
                <CardContent>
                  <LazyMount minHeight={224} fallback={<BlockFallback className="h-56" />}>
                  <Suspense fallback={<BlockFallback className="h-56" />}>
                  <Kanban
                    columns={[
                      { id: 'todo', title: 'A fazer', cards: [
                        { id: 'k1', title: 'Desenhar tela de onboarding', tag: 'Design' },
                        { id: 'k2', title: 'Revisar tokens de cor', tag: 'DS' },
                      ]},
                      { id: 'doing', title: 'Em progresso', cards: [
                        { id: 'k3', title: 'Integrar data table', tag: 'Front' },
                      ]},
                      { id: 'done', title: 'Concluído', cards: [
                        { id: 'k4', title: 'Publicar demo', tag: 'Deploy' },
                        { id: 'k5', title: 'Configurar CI', tag: 'Infra' },
                      ]},
                    ]}
                  />
                  </Suspense>
                  </LazyMount>
                </CardContent>
              </Card>
            </div>
          </Section>

          {/* Tokens */}
          <Section id="tokens" eyebrow="Design tokens" title="Fundações" description="As variáveis que todo componente consome: cor, raio e espaçamento.">
            <div className="flex flex-col gap-5">
              <Card>
                <CardHeader><CardTitle className="text-base">Cores</CardTitle><CardDescription>Paleta azul-marinho, muda com o tema.</CardDescription></CardHeader>
                <CardContent><ColorTokens /></CardContent>
              </Card>
              <div className="grid gap-5 lg:grid-cols-2">
                <Card>
                  <CardHeader><CardTitle className="text-base">Raios</CardTitle><CardDescription>Escala de border-radius.</CardDescription></CardHeader>
                  <CardContent><RadiusScale /></CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Espaçamento</CardTitle><CardDescription>Escala base de 4px.</CardDescription></CardHeader>
                  <CardContent><SpacingScale /></CardContent>
                </Card>
              </div>
            </div>
          </Section>

          {/* Docs */}
          <Section id="docs" eyebrow="Documentação" title="Uso dos componentes" description="Cada bloco mostra o componente ao vivo e o código pronto pra copiar.">
            <div className="grid gap-5 lg:grid-cols-2">
              <ComponentPreview
                name="Button"
                description="Variantes e tamanhos."
                code={`<Button>Primário</Button>\n<Button variant="outline">Outline</Button>\n<Button variant="destructive">Excluir</Button>`}
              >
                <Button>Primário</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Excluir</Button>
              </ComponentPreview>

              <ComponentPreview
                name="Badge"
                description="Estados semânticos."
                code={`<Badge variant="success">Ativo</Badge>\n<Badge variant="warning">Pendente</Badge>\n<Badge variant="destructive">Erro</Badge>`}
              >
                <Badge variant="success">Ativo</Badge>
                <Badge variant="warning">Pendente</Badge>
                <Badge variant="destructive">Erro</Badge>
              </ComponentPreview>

              <ComponentPreview
                name="Switch"
                description="Alternância acessível."
                code={`const [on, setOn] = useState(true);\n\n<Switch checked={on} onCheckedChange={setOn} />`}
              >
                <Switch defaultChecked aria-label="Exemplo" />
                <span className="text-sm text-muted-foreground">Notificações</span>
              </ComponentPreview>

              <ComponentPreview
                name="Progress"
                description="Progresso com tom semântico."
                code={`<Progress value={64} />\n<Progress value={92} tone="warning" />`}
              >
                <div className="flex w-full flex-col gap-3">
                  <Progress value={64} />
                  <Progress value={92} tone="warning" />
                </div>
              </ComponentPreview>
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

          {/* FAQ */}
          <Section id="faq" eyebrow="Ajuda" title="Perguntas frequentes" description="Accordion acessível do Radix, um item aberto por vez.">
            <Card className="px-5">
              <Accordion type="single" collapsible defaultValue="q1">
                <AccordionItem value="q1">
                  <AccordionTrigger>Posso usar estes componentes no meu projeto?</AccordionTrigger>
                  <AccordionContent>Sim. São construídos sobre Radix e Tailwind, copiáveis para dentro do seu código — você fica dono deles, como no modelo do shadcn.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="q2">
                  <AccordionTrigger>Como funciona o tema claro/escuro?</AccordionTrigger>
                  <AccordionContent>Todas as cores vêm de tokens (CSS custom properties) mapeados no Tailwind v4. Trocar a classe <code>dark</code> reestiliza tudo, sem variantes duplicadas.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="q3">
                  <AccordionTrigger>É acessível?</AccordionTrigger>
                  <AccordionContent>Os overlays, abas, accordion e seleção usam primitivos do Radix (foco, teclado e ARIA), com foco visível em todos os controles.</AccordionContent>
                </AccordionItem>
              </Accordion>
            </Card>
          </Section>

          {/* Data table */}
          <Section id="data" eyebrow="Em ação" title="Data table" description="Busca, ordenação, filtro por status, ações por linha e paginação — com carregamento assíncrono via TanStack Query.">
            <LazyMount minHeight={384} fallback={<BlockFallback className="h-96" />}>
              <Suspense fallback={<BlockFallback className="h-96" />}>
                <DataTable />
              </Suspense>
            </LazyMount>
          </Section>
          </main>
        </div>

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
