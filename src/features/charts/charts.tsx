import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const SERIES = ['var(--primary)', '#f0a23b', '#3ddc97', '#60a5fa', '#e5544b'];

const tooltipStyle = {
  background: 'var(--popover)',
  border: '1px solid var(--border)',
  borderRadius: 10,
  color: 'var(--foreground)',
  fontSize: 12,
};

const compact = (n: number) => new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

/** Reusable chart card wrapper so every chart shares spacing, title and height. */
export function ChartCard({ title, description, children }: { title: string; description?: string; children: React.ReactElement }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          {children}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function AreaTrend({ data, xKey, yKey }: { data: Record<string, number | string>[]; xKey: string; yKey: string }) {
  return (
    <AreaChart data={data} margin={{ top: 6, right: 6, bottom: 0, left: 0 }}>
      <defs>
        <linearGradient id="fillArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
        </linearGradient>
      </defs>
      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
      <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
      <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} width={46} tickFormatter={compact} />
      <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: 'var(--border)' }} />
      <Area type="monotone" dataKey={yKey} stroke="var(--primary)" strokeWidth={2} fill="url(#fillArea)" />
    </AreaChart>
  );
}

export function BarCompare({ data, xKey, yKey }: { data: Record<string, number | string>[]; xKey: string; yKey: string }) {
  return (
    <BarChart data={data} margin={{ top: 6, right: 6, bottom: 0, left: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
      <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
      <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} width={34} allowDecimals={false} />
      <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'var(--accent)' }} />
      <Bar dataKey={yKey} radius={[6, 6, 0, 0]} fill="var(--primary)" />
    </BarChart>
  );
}

export function DonutSplit({ data, nameKey, valueKey }: { data: Record<string, number | string>[]; nameKey: string; valueKey: string }) {
  return (
    <PieChart>
      <Tooltip contentStyle={tooltipStyle} />
      <Pie data={data} dataKey={valueKey} nameKey={nameKey} innerRadius={52} outerRadius={82} paddingAngle={3} stroke="none">
        {data.map((_, i) => (
          <Cell key={i} fill={SERIES[i % SERIES.length]} />
        ))}
      </Pie>
    </PieChart>
  );
}
