import { AreaTrend, BarCompare, ChartCard, DonutSplit } from '@/features/charts/charts';

const AREA_DATA = [
  { m: 'Jul', v: 1200 }, { m: 'Ago', v: 1700 }, { m: 'Set', v: 1500 },
  { m: 'Out', v: 2100 }, { m: 'Nov', v: 2600 }, { m: 'Dez', v: 3200 },
];
const BAR_DATA = [
  { t: 'Admin', v: 8 }, { t: 'Editor', v: 21 }, { t: 'Viewer', v: 34 }, { t: 'Owner', v: 1 },
];
const DONUT_DATA = [
  { name: 'Ativos', v: 38 }, { name: 'Convidados', v: 7 }, { name: 'Suspensos', v: 3 },
];

export default function ChartsGrid() {
  return (
    <>
      <ChartCard title="Receita recorrente" description="Últimos 6 meses (US$)">
        <AreaTrend data={AREA_DATA} xKey="m" yKey="v" />
      </ChartCard>
      <ChartCard title="Integrantes por papel" description="Distribuição atual">
        <BarCompare data={BAR_DATA} xKey="t" yKey="v" />
      </ChartCard>
      <ChartCard title="Status dos integrantes" description="Proporção da base">
        <DonutSplit data={DONUT_DATA} nameKey="name" valueKey="v" />
      </ChartCard>
    </>
  );
}
