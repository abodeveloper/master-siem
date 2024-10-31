import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';
import dayjs from 'dayjs';
import { get } from 'lodash';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

interface GraphProps {
  data: {
    itemid: string;
    type: string;
    snmp_oid: string;
    hostid: string;
    name: string;
    key_: string;
    delay: string;
    history: string;
    trends: string;
    status: string;
    value_type: string;
    trapper_hosts: string;
    units: string;
    formula: string;
    logtimefmt: string;
    templateid: string;
    valuemapid: string;
    params: string;
    ipmi_sensor: string;
    authtype: string;
    username: string;
    password: string;
    publickey: string;
    privatekey: string;
    flags: string;
    interfaceid: string;
    description: string;
    inventory_link: string;
    lifetime: string;
    evaltype: string;
    jmx_endpoint: string;
    master_itemid: string;
    timeout: string;
    url: string;
    query_fields: string;
    posts: string;
    status_codes: string;
    follow_redirects: string;
    post_type: string;
    http_proxy: string;
    headers: string;
    retrieve_mode: string;
    request_method: string;
    output_format: string;
    ssl_cert_file: string;
    ssl_key_file: string;
    ssl_key_password: string;
    verify_peer: string;
    verify_host: string;
    allow_traps: string;
    discover: string;
    uuid: string;
    name_upper: string;
    historyData: Array<{
      itemid: string;
      clock: string;
      value: string;
      ns: string;
    }>;
  };
  gridHeight?: number;
  isLoading?: boolean;
}

const ItemGraph: React.FC<GraphProps> = ({ data, gridHeight = 300, isLoading = false }) => {
  const { t } = useTranslation();

  const count_gitems = 1;

  const unitLeft = data.units || '';

  const grid_height = gridHeight;
  const legent_item = 15;
  const legent_item_gap = 10;
  const legend_height = count_gitems * legent_item + (count_gitems - 1) * legent_item_gap + 50;

  const chart_height = legend_height + grid_height;

  const itemData = get(data, 'historyData', []).map((i) => Number(get(i, 'value')));
  const lastValue = itemData.length > 0 ? itemData[itemData.length - 1] : null;
  const maxValue = itemData.length > 0 ? Math.max(...itemData) : null;
  const minValue = itemData.length > 0 ? Math.min(...itemData) : null;
  const avgValue =
    itemData.length > 0
      ? (itemData.reduce((acc, val) => acc + val, 0) / itemData.length).toFixed(2)
      : null;

  const series = useMemo(() => {
    return [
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
        // markLine: {
        //   data: [
        //     {
        //       yAxis: 30, // Tekis chiziqning y qiymati (siz xohlagan qiymat)
        //       label: {
        //         show: false
        //       },
        //       name: get(trigger, 'event_name'),
        //       lineStyle: {
        //         type: 'dashed',
        //         color: 'red' // Chiziq rangi
        //       }
        //     }
        //   ]
        // }
      }
    ];
  }, [data]);

  const legendName = useMemo(() => {
    return [get(data, 'name', '')];
  }, [data]);

  const timeData = get(data, 'historyData', []).map((item, index, array) => {
    const clock = get(item, 'clock', '');
    const formattedTime =
      index === 0 || index === array.length - 1 // Boshlanish va tugash vaqtini ajratish
        ? dayjs.unix(Number(clock)).format('YYYY-MM-DD HH:mm') // Boshi va oxiri uchun DD-MM HH:mm format
        : dayjs.unix(Number(clock)).format('YYYY-MM-DD HH:mm'); // O'rtadagi vaqtlar uchun HH:mm format

    return formattedTime;
  });

  const chartOption = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      data: legendName,
      bottom: '0',
      left: 'left',
      orient: 'vertical',
      itemGap: legent_item_gap,
      type: 'scroll',
      height: legend_height,
      itemHeight: legent_item,
      formatter: (name: string) => {
        const seriesItem = series.find((s) => s.name === name);
        if (!seriesItem) return name;

        const formatValue = (value: number | null) => {
          if (value === null) return 'N/A';
          return Number.isInteger(value) ? value : value.toFixed(2);
        };

        const lastValue = formatValue(seriesItem.lastValue);
        const maxValue = formatValue(seriesItem.maxValue);
        const minValue = formatValue(seriesItem.minValue);
        const avgValue = formatValue(Number(seriesItem.avgValue));

        return `${name} -  ${t('last')}: ${lastValue} | ${t('min')}: ${minValue} | ${t('max')}: ${maxValue} | ${t('avg')}: ${avgValue}`;
      }
    },
    grid: {
      top: '15px',
      left: '10px',
      right: '10px',
      containLabel: true,
      height: grid_height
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
        formatter: (value: string) => {
          const minutes = dayjs(value, 'HH:mm').minute();
          return minutes % 30 === 0 ? `{red|${value}}` : value;
        },
        rich: {
          red: {
            color: 'green'
          }
        },
        interval: (index: number) => index % Math.ceil(timeData.length / 13) === 0
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        show: true,
        symbol: ['none', 'arrow'],
        symbolSize: [8, 10]
      },
      axisLabel: {
        formatter: (value: number) => {
          return `${value} ${unitLeft}`;
        }
      }
    },
    series: series
  };

  return (
    <CustomReactEchart
      option={chartOption}
      style={{ height: `${chart_height}px` }}
      showLoading={isLoading}
    />
  );
};

export default ItemGraph;
