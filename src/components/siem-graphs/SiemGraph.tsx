import React, { useEffect, useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { get } from 'lodash';
import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';
import dayjs from 'dayjs';

// GraphType mumkin bo'lgan qiymatlari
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
  height: string;
}

const SiemGraph: React.FC<GraphProps> = ({ data, height }) => {
  // Common options for all graph types
  const commonOptions = {
    tooltip: {
      trigger: 'item'
    }
  };

  const graphtype = get(data, 'graphtype', '0');

  const unit = get(data, 'gitems[0].item.units', '');

  const count_gitems = get(data, 'gitems', []).length;

  // Graph configuration based on graphtype
  const getOptions = () => {
    switch (graphtype) {
      case GraphType.PIE: {
        const chart_data = get(data, 'gitems', []).map((item) => ({
          name: get(item, 'item.name', ''),
          value: Number(get(item, 'item.historyData[0].value', 0))
        }));

        const totalValue = chart_data.reduce((sum, item) => sum + Number(item.value), 0);

        return {
          tooltip: {
            trigger: 'item',
            formatter: '{b}: {c} ({d}%)',
            textStyle: {
              fontFamily: 'Inter'
            }
          },
          legend: {
            top: '0',
            orient: 'vertical',
            left: 'left',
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
            }
          },
          series: [
            {
              type: 'pie',
              radius: ['40%', '80%'],
              center: ['50%', '50%'],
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
      }

      case GraphType.NORMAL: {
        const series = get(data, 'gitems', []).map((item) => {
          const drawtype = Number(get(item, 'drawtype', '0'));
          const itemData = get(item, 'item.historyData', []).map((i) => Number(get(i, 'value')));

          let seriesItem = {
            name: get(item, 'item.name'),
            type: 'line', // Default type
            data: itemData,
            color: `#${get(item, 'color')}`
          };

          switch (drawtype) {
            case 0:
              seriesItem.type = 'line';
              break;
            case 1:
              seriesItem = { ...seriesItem, type: 'line', areaStyle: {} };
              break;
            case 2:
              seriesItem = { ...seriesItem, type: 'line', lineWidth: 4 };
              break;
            case 3:
              seriesItem = { ...seriesItem, type: 'scatter', symbol: 'circle', symbolSize: 5 };
              break;
            case 4:
              seriesItem = { ...seriesItem, type: 'line', lineDash: [5, 5] };
              break;
            case 5:
              seriesItem = {
                ...seriesItem,
                type: 'line',
                lineWidth: 2,
                opacity: 0.8,
                lineStyle: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    { offset: 0, color: 'red' },
                    { offset: 1, color: 'blue' }
                  ]
                }
              };
              break;
            default:
              break;
          }

          return seriesItem;
        });

        const legendName = get(data, 'gitems', []).map((item) => get(item, 'item.name', ''));
        const timeData = get(data, 'gitems[0].item.historyData', []).map((item, index, array) => {
          const clock = get(item, 'clock', '');
          const formattedTime =
            index === 0 || index === array.length - 1 // Boshlanish va tugash vaqtini ajratish
              ? dayjs.unix(Number(clock)).format('DD-MM HH:mm') // Boshi va oxiri uchun DD-MM HH:mm format
              : dayjs.unix(Number(clock)).format('HH:mm'); // O'rtadagi vaqtlar uchun HH:mm format

          return formattedTime;
        });

        const legendHeight = count_gitems * 30;

        return {
          ...commonOptions,
          legend: {
            data: legendName,
            bottom: '0', // Legend pastda
            left: 'left',
            orient: 'vertical',
            itemGap: 10, // Legend elementlari o'rtasidagi bo'shliq
            padding: [0, 0] // Legendning ustidan va pastidan bo'shliq
          },
          grid: {
            top: '15px',
            left: '0%',
            right: '0%',
            bottom: legendHeight, // Legend balandligini hisobga olgan holda 50px pastda
            containLabel: true
          },
          xAxis: {
            type: 'category',
            boundaryGap: true,
            data: timeData,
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
            axisLabel: {
              formatter: (value: number) => {
                return `${value} ${unit}`; // Format the label to include the unit
              }
            }
          },
          series: series
        };
      }

      case GraphType.STACKED: {
        const series = get(data, 'gitems', []).map((item) => {
          const drawtype = Number(get(item, 'drawtype', '0'));
          const itemData = get(item, 'item.historyData', []).map((i) => Number(get(i, 'value')));

          let seriesItem = {
            name: get(item, 'item.name'),
            type: 'line', // Default type
            data: itemData,
            color: `#${get(item, 'color')}`
          };
          return seriesItem;
        });

        const legendName = get(data, 'gitems', []).map((item) => get(item, 'item.name', ''));
        const timeData = get(data, 'gitems[0].item.historyData', []).map((item, index, array) => {
          const clock = get(item, 'clock', '');
          const formattedTime =
            index === 0 || index === array.length - 1 // Boshlanish va tugash vaqtini ajratish
              ? dayjs.unix(Number(clock)).format('DD-MM HH:mm') // Boshi va oxiri uchun DD-MM HH:mm format
              : dayjs.unix(Number(clock)).format('HH:mm'); // O'rtadagi vaqtlar uchun HH:mm format

          return formattedTime;
        });

        const legendHeight = count_gitems * 30;

        return {
          ...commonOptions,
          legend: {
            data: legendName,
            bottom: '0', // Legend pastda
            left: 'left',
            orient: 'vertical',
            itemGap: 10, // Legend elementlari o'rtasidagi bo'shliq
            padding: [0, 0] // Legendning ustidan va pastidan bo'shliq
          },
          grid: {
            top: '15px',
            left: '0%',
            right: '10%',
            bottom: legendHeight, // Legend balandligini hisobga olgan holda 50px pastda
            containLabel: true
          },
          xAxis: {
            type: 'category',
            boundaryGap: true,
            data: timeData,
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
            axisLabel: {
              formatter: (value: number) => {
                return `${value} ${unit}`; // Format the label to include the unit
              }
            }
          },
          series: series
        };
      }

      default:
        return {};
    }
  };

  const chartOptions = useMemo(() => getOptions(), [data]); // Options o'zgarganda yangilanish

  return <CustomReactEchart option={chartOptions} style={{ height: `${Number(height)}px` }} />;
};

export default SiemGraph;
