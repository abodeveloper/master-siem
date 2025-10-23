import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';
import dayjs from 'dayjs';
import { get } from 'lodash';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { formatValueWithUnits } from 'utils/format-value-with-units';

interface GraphProps {
  data: any;
  gridHeight?: number;
  isLoading?: boolean;
}

const ItemGraph: React.FC<GraphProps> = ({ data, gridHeight = 300, isLoading = false }) => {
  const { t } = useTranslation();
  const unitLeft = data.units || '';

  const itemData = get(data, 'historyData', []).map((i) => Number(get(i, 'value')));
  const lastValue = itemData.at(-1) ?? null;
  const maxValue = itemData.length > 0 ? Math.max(...itemData) : null;
  const minValue = itemData.length > 0 ? Math.min(...itemData) : null;
  const avgValue =
    itemData.length > 0
      ? Number((itemData.reduce((acc, val) => acc + val, 0) / itemData.length).toFixed(2))
      : null;

  /** 🔹 Y o‘qi diapazoni (min va max ga yaqin qilib olish) */
  const yMin = minValue !== null ? minValue - Math.abs(minValue * 0.1) : 0;
  const yMax = maxValue !== null ? maxValue + Math.abs(maxValue * 0.1) : undefined;

  const legendName = useMemo(() => [get(data, 'name', '')], [data]);

  const series = useMemo(
    () => [
      {
        name: get(data, 'name', ''),
        data: itemData,
        type: 'line',
        color: '#199C0D',
        symbol: 'circle',
        symbolSize: 4,
        lineStyle: { width: 1 },
        smooth: true,
        lastValue,
        maxValue,
        minValue,
        avgValue
      }
    ],
    [data]
  );

  const timeData = get(data, 'historyData', []).map((item) =>
    dayjs.unix(Number(item.clock)).format('YYYY-MM-DD HH:mm')
  );

  const chartOption = {
    tooltip: {
      trigger: 'axis',
      formatter: (params: any) => {
        const p = params[0];
        return `${p.name}<br/>${p.seriesName}: <b>${formatValueWithUnits(p.value, unitLeft)}</b>`;
      }
    },
    legend: {
      data: legendName,
      bottom: '0',
      left: 'left',
      orient: 'vertical',
      type: 'scroll',
      formatter: (name: string) => {
        const s = series.find((x) => x.name === name);
        if (!s) return name;
        return `${name} - ${t('last')}: ${formatValueWithUnits(s.lastValue, unitLeft)} | ${t('min')}: ${formatValueWithUnits(s.minValue, unitLeft)} | ${t('max')}: ${formatValueWithUnits(s.maxValue, unitLeft)} | ${t('avg')}: ${formatValueWithUnits(s.avgValue, unitLeft)}`;
      }
    },
    grid: {
      top: '15px',
      left: '10px',
      right: '10px',
      containLabel: true,
      height: gridHeight
    },
    xAxis: {
      type: 'category',
      boundaryGap: true,
      data: timeData,
      axisLine: {
        show: true,
        symbol: ['none', 'arrow'],
        symbolSize: [8, 10]
      },
      axisLabel: {
        rotate: 90,
        interval: (index: number) => index % Math.ceil(timeData.length / 13) === 0
      }
    },
    yAxis: {
      type: 'value',
      min: yMin,
      max: yMax,
      axisLine: {
        show: true,
        symbol: ['none', 'arrow'],
        symbolSize: [8, 10]
      },
      axisLabel: {
        formatter: (value: number) => formatValueWithUnits(value, unitLeft)
      }
    },
    series
  };

  return (
    <CustomReactEchart
      option={chartOption}
      style={{ height: `${gridHeight + 80}px` }}
      showLoading={isLoading}
    />
  );
};

export default ItemGraph;
