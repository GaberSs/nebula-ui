import { Moon, Sparkles, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DataTable } from '@/features/members/DataTable';
import { useTheme } from '@/hooks/useTheme';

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
    <div className="min-h-screen">
      {/* Hero */}
      <header className="aurora border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>
            Nebula UI
          </div>
          <div className="flex items-center gap-3">
            <Sun className="size-4 text-muted-foreground" />
            <Switch checked={theme === 'dark'} onCheckedChange={toggle} aria-label="Alternar tema" />
            <Moon className="size-4 text-muted-foreground" />
          </div>
        </div>
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-10">
          <Badge variant="outline" className="mb-4"><Sparkles /> Design System · v0.1</Badge>
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            Componentes acessíveis,<br />com uma identidade própria.
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Um sistema de componentes em React + TypeScript sobre Tailwind, Radix e shadcn, com uma data table de verdade
            movida a TanStack Table e TanStack Query.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button size="lg" asChild><a href="#data">Ver a data table</a></Button>
            <Button size="lg" variant="outline" asChild><a href="#componentes">Explorar componentes</a></Button>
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
              <CardHeader><CardTitle>Formulário</CardTitle><CardDescription>Input, switch e foco acessível.</CardDescription></CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Input placeholder="seu@email.com" aria-label="E-mail" />
                <label className="flex items-center justify-between text-sm">
                  Notificações por e-mail
                  <Switch defaultChecked aria-label="Notificações" />
                </label>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Overlays & navegação</CardTitle><CardDescription>Dialog e tabs do Radix.</CardDescription></CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Dialog>
                  <DialogTrigger asChild><Button variant="outline">Abrir diálogo</Button></DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Convidar integrante</DialogTitle>
                      <DialogDescription>Envie um convite por e-mail para acessar o workspace.</DialogDescription>
                    </DialogHeader>
                    <Input placeholder="nome@empresa.com" aria-label="E-mail do convidado" />
                    <div className="mt-4 flex justify-end gap-2">
                      <DialogClose asChild><Button variant="ghost">Cancelar</Button></DialogClose>
                      <DialogClose asChild><Button>Enviar convite</Button></DialogClose>
                    </div>
                  </DialogContent>
                </Dialog>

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
          </div>
        </Section>

        {/* Data table */}
        <Section id="data" eyebrow="Em ação" title="Data table" description="Busca, ordenação, filtro por status e paginação — com carregamento assíncrono via TanStack Query.">
          <DataTable />
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-6 py-6 text-sm text-muted-foreground">
          <span>Nebula UI — React · TypeScript · Tailwind · Radix · TanStack</span>
          <span>Peça de portfólio front-end</span>
        </div>
      </footer>
    </div>
  );
}
