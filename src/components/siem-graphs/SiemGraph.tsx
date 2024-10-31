import { get } from 'lodash';
import React, { useMemo } from 'react';
import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

enum GraphType {
  NORMAL = '0',
  STACKED = '1',
  PIE = '2',
  EXPLODED = '3'
}

interface GraphProps {
  data: {
    graphid: string;
    name: string;
    width: string;
    height: string;
    yaxismin: string;
    yaxismax: string;
    templateid: string;
    show_work_period: string;
    show_triggers: string;
    graphtype: string;
    show_legend: string;
    show_3d: string;
    percent_left: string;
    percent_right: string;
    ymin_type: string;
    ymax_type: string;
    ymin_itemid: string;
    ymax_itemid: string;
    flags: string;
    discover: string;
    uuid: string;
    gitems: Array<{
      gitemid: string;
      graphid: string;
      itemid: string;
      drawtype: string;
      sortorder: string;
      color: string;
      yaxisside: string;
      calc_fnc: string;
      type: string;
      item: {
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
    }>[];
  };
  gridHeight?: number;
  isLoading?: boolean;
}

const SiemGraph: React.FC<GraphProps> = ({ data, gridHeight = 300, isLoading = false }) => {
  const graphtype = get(data, 'graphtype', '0');

  const gitems = get(data, 'gitems', []);
  const count_gitems = gitems.length;

  const grid_height = gridHeight;
  const legent_item = 15;
  const legent_item_gap = 10;
  const legend_height = count_gitems * legent_item + (count_gitems - 1) * legent_item_gap + 50;

  const chart_height = legend_height + grid_height;

  if (graphtype === GraphType.PIE) {
    return (
      <PieGraph
        data={data}
        legend_height={legend_height}
        legent_item={legent_item_gap}
        legent_item_gap={legent_item_gap}
        grid_height={grid_height}
        chart_height={chart_height}
        isLoading={isLoading}
      />
    );
  }

  if (graphtype === GraphType.NORMAL || graphtype === GraphType.STACKED) {
    return (
      <StackedGraph
        data={data}
        legend_height={legend_height}
        legent_item={legent_item_gap}
        legent_item_gap={legent_item_gap}
        grid_height={grid_height}
        chart_height={chart_height}
        isLoading={isLoading}
      />
    );
  }

  return null; // Hech narsa ko'rsatmaslik
};

export default SiemGraph;

interface ChartProps extends GraphProps {
  legend_height: number;
  legent_item: number;
  legent_item_gap: number;
  grid_height: number;
  chart_height: number;
  isLoading?: boolean;
}

const StackedGraph: React.FC<ChartProps> = ({
  data,
  legend_height,
  legent_item,
  legent_item_gap,
  grid_height,
  chart_height,
  isLoading
}) => {
  const { t } = useTranslation();

  const gitems = get(data, 'gitems', []);

  const uniqueYaxisSides = new Set(gitems.map((item) => item.yaxisside));
  const uniqueYaxisSideCount = uniqueYaxisSides.size;

  const unitLeft =
    gitems.length === 0 ? '' : gitems.find((item) => item.yaxisside == 0)?.item?.units || '';
  const unitRight =
    gitems.length === 0 ? '' : gitems.find((item) => item.yaxisside == 1)?.item?.units || '';

  const series = get(data, 'gitems', []).map((item) => {
    const drawtype = Number(get(item, 'drawtype', '0'));

    const itemData = get(item, 'item.historyData', []).map((i) => Number(get(i, 'value')));

    // `lastValue` — so'nggi qiymat
    const lastValue = itemData.length > 0 ? itemData[itemData.length - 1] : null;

    // `maxValue` — maksimal qiymat
    const maxValue = itemData.length > 0 ? Math.max(...itemData) : null;

    // `minValue` — minimal qiymat
    const minValue = itemData.length > 0 ? Math.min(...itemData) : null;

    // `avgValue` — o'rtacha qiymat
    const avgValue =
      itemData.length > 0
        ? (itemData.reduce((acc, val) => acc + val, 0) / itemData.length).toFixed(2)
        : null;

    const colorHex = `#${get(item, 'color')}`;

    // Chizma uslublari uchun turli xil parametrlar
    let seriesItem: any = {
      name: get(item, 'item.name'),
      data: itemData,
      color: colorHex,
      ...(uniqueYaxisSideCount == 2 && { yAxisIndex: get(item, 'yaxisside') }),
      symbol: 'circle',
      symbolSize: 4,
      lineStyle: { width: 1 },
      smooth: true,
      lastValue, // So'nggi qiymat
      maxValue, // Maksimal qiymat
      minValue, // Minimal qiymat
      avgValue // O'rtacha qiymat
    };

    // `drawtype` ga mos keladigan grafik uslubini tanlash
    switch (drawtype) {
      case 0:
        seriesItem.type = 'line'; // Oddiy chiziq
        break;
      case 1:
        seriesItem.type = 'line'; // Chiziq osti to'ldirilgan grafik
        seriesItem.areaStyle = {
          color: `#${get(item, 'color')}`
        };
        break;
      case 2:
        seriesItem.type = 'line'; // Qalin chiziq
        seriesItem.lineStyle = { width: 3 }; // Qalinligi 3 px bo'lgan chiziq
        break;
      case 3:
        seriesItem.type = 'line'; // Nuqtali chiziq
        seriesItem.lineStyle = { type: 'dotted' };
        break;
      case 4:
        seriesItem.type = 'line'; // Chiziq qirqib olingan (dash)
        seriesItem.lineStyle = { type: 'dashed' };
        break;
      case 5:
        seriesItem.type = 'line'; // Gradient chiziq (chiziqning rang o'zgarishi)
        seriesItem.areaStyle = {
          color: {
            type: 'linear', // Linear gradient
            x: 0,
            y: 0,
            x2: 0,
            y2: 1, // Yuqoridan pastga gradient
            colorStops: [
              { offset: 0, color: `${colorHex}90` }, // Boshlanish rangi (asosiy rang, yuqori qismi)
              { offset: 1, color: `${colorHex}35` } // Tugash rangi (asosiy rangning pastroq shaffofligi)
            ],
            global: false // Gradient lokal bo'lishi uchun
          }
        };
        break;
      default:
        seriesItem.type = 'line'; // Default chiziq turi
        break;
    }

    return seriesItem;
  });

  const legendName = get(data, 'gitems', []).map((item) => get(item, 'item.name', ''));
  const timeData = get(data, 'gitems[0].item.historyData', []).map((item, index, array) => {
    const clock = get(item, 'clock', '');
    const formattedTime =
      index === 0 || index === array.length - 1 // Boshlanish va tugash vaqtini ajratish
        ? dayjs.unix(Number(clock)).format('YYYY-MM-DD HH:mm') // Boshi va oxiri uchun DD-MM HH:mm format
        : dayjs.unix(Number(clock)).format('YYYY-MM-DD HH:mm'); // O'rtadagi vaqtlar uchun HH:mm format

    return formattedTime;
  });

  const chartOptions = useMemo(() => {
    return {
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
      yAxis:
        uniqueYaxisSideCount !== 2
          ? {
              type: 'value',
              //position: 'left',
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
            }
          : [
              {
                type: 'value',
                position: 'left',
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
              {
                type: 'value',
                position: 'right',
                axisLine: {
                  show: true,
                  symbol: ['none', 'arrow'],
                  symbolSize: [8, 10]
                },
                axisLabel: {
                  formatter: (value: number) => {
                    return `${value} ${unitRight}`;
                  }
                }
              }
            ],
      series: series
    };
  }, [series, timeData, legendName, unitLeft, unitRight, uniqueYaxisSideCount]);

  return (
    <CustomReactEchart
      option={chartOptions}
      style={{ height: chart_height }}
      showLoading={isLoading}
    />
  );
};

const PieGraph: React.FC<ChartProps> = ({
  data,
  legend_height,
  legent_item,
  legent_item_gap,
  grid_height,
  chart_height,
  isLoading
}) => {
  const gitems = get(data, 'gitems', []);

  const chart_data = get(data, 'gitems', []).map((item) => ({
    name: get(item, 'item.name', ''),
    value: Number(get(item, 'item.historyData[0].value', 0))
  }));

  const totalValue = chart_data.reduce((sum, item) => sum + Number(item.value), 0);

  const chartOptions = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)',
      textStyle: {
        fontFamily: 'Inter'
      }
    },
    legend: {
      textStyle: {
        fontFamily: 'Inter'
      },
      formatter: (name: string) => {
        const item = chart_data.find((d) => d.name === name);
        if (item) {
          const percentage = (Number(item.value) / totalValue) * 100;
          const formattedPercentage = Number.isInteger(percentage)
            ? percentage.toFixed(0)
            : percentage.toFixed(1);
          return `${name} - ${item.value} (${formattedPercentage}%)`;
        }
        return name;
      },
      bottom: '0',
      left: 'left',
      orient: 'vertical',
      itemGap: legent_item_gap,
      type: 'scroll',
      height: legend_height,
      itemHeight: legent_item
    },
    grid: {
      top: '15px',
      left: '0',
      right: '0',
      containLabel: true,
      height: grid_height
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '40%'],
        startAngle: 0,
        endAngle: 360,
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 4
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold',
            fontFamily: 'Inter'
          }
        },
        labelLine: {
          show: false
        },
        data: chart_data
      }
    ]
  };

  return (
    <CustomReactEchart
      option={chartOptions}
      style={{ height: chart_height }}
      showLoading={isLoading}
    />
  );
};
