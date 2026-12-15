import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const schema = z.object({
  name: z.string().min(2, 'Informe pelo menos 2 caracteres.'),
  email: z.string().min(1, 'Informe o e-mail.').email('E-mail inválido.'),
  role: z.enum(['admin', 'editor', 'viewer'], { message: 'Escolha um papel.' }),
  message: z.string().max(240, 'Máximo de 240 caracteres.').optional(),
  terms: z.literal(true, { message: 'É preciso aceitar os termos.' }),
});

type FormValues = z.infer<typeof schema>;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-destructive">{message}</p>;
}

export function InviteForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', message: '' },
    mode: 'onTouched',
  });

  const message = watch('message') ?? '';

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 700)); // simula envio
    toast.success('Convite enviado', { description: `${values.name} · ${values.email}` });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2" noValidate>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">Nome</Label>
        <Input id="name" placeholder="Ana Souza" aria-invalid={!!errors.name} {...register('name')} />
        <FieldError message={errors.name?.message} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" type="email" placeholder="ana@empresa.com" aria-invalid={!!errors.email} {...register('email')} />
        <FieldError message={errors.email?.message} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Papel</Label>
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger aria-invalid={!!errors.role}>
                <SelectValue placeholder="Selecione…" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="editor">Editor</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
        <FieldError message={errors.role?.message} />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="message">Mensagem <span className="font-normal text-muted-foreground">(opcional)</span></Label>
          <span className="text-xs tabular-nums text-muted-foreground">{message.length}/240</span>
        </div>
        <Textarea id="message" rows={1} placeholder="Uma nota de boas-vindas…" className="min-h-10" {...register('message')} />
        <FieldError message={errors.message?.message} />
      </div>

      <div className="sm:col-span-2 flex flex-col gap-1.5">
        <Controller
          control={control}
          name="terms"
          render={({ field }) => (
            <label className="flex items-center gap-2.5 text-sm">
              <Checkbox checked={field.value} onCheckedChange={field.onChange} aria-invalid={!!errors.terms} />
              Aceito os termos de uso e a política de privacidade.
            </label>
          )}
        />
        <FieldError message={errors.terms?.message} />
      </div>

      <div className="sm:col-span-2 flex items-center gap-3">
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Enviando…' : 'Enviar convite'}</Button>
        <Button type="button" variant="ghost" onClick={() => reset()}>Limpar</Button>
      </div>
    </form>
  );
}
