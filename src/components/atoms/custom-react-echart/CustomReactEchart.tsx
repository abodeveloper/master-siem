import * as echarts from 'echarts';
import ReactECharts from 'echarts-for-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import useSettingsStore from 'store/useSettingsStore';

// Light theme JSON
const lightThemeJson = {
  color: [
    '#c1232b',
    '#27727b',
    '#fcce10',
    '#e87c25',
    '#b5c334',
    '#fe8463',
    '#9bca63',
    '#fad860',
    '#f3a43b',
    '#60c0dd',
    '#d7504b',
    '#c6e579',
    '#f4e001',
    '#f0805a',
    '#26c0c0'
  ],
  backgroundColor: 'rgba(0,0,0,0)',
  textStyle: {},
  title: {
    textStyle: {
      color: '#27727b'
    },
    subtextStyle: {
      color: '#aaaaaa'
    }
  },
  line: {
    itemStyle: {
      borderWidth: 1
    },
    lineStyle: {
      width: '3'
    },
    symbolSize: '5',
    symbol: 'emptyCircle',
    smooth: false
  },
  radar: {
    itemStyle: {
      borderWidth: 1
    },
    lineStyle: {
      width: '3'
    },
    symbolSize: '5',
    symbol: 'emptyCircle',
    smooth: false
  },
  bar: {
    itemStyle: {
      barBorderWidth: 0,
      barBorderColor: '#cccccc'
    }
  },
  pie: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#cccccc'
    }
  },
  scatter: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#cccccc'
    }
  },
  boxplot: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#cccccc'
    }
  },
  parallel: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#cccccc'
    }
  },
  sankey: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#cccccc'
    }
  },
  funnel: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#cccccc'
    }
  },
  gauge: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#cccccc'
    }
  },
  candlestick: {
    itemStyle: {
      color: '#c1232b',
      color0: '#b5c334',
      borderColor: '#c1232b',
      borderColor0: '#b5c334',
      borderWidth: 1
    }
  },
  graph: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#cccccc'
    },
    lineStyle: {
      width: 1,
      color: '#aaaaaa'
    },
    symbolSize: '5',
    symbol: 'emptyCircle',
    smooth: false,
    color: [
      '#c1232b',
      '#27727b',
      '#fcce10',
      '#e87c25',
      '#b5c334',
      '#fe8463',
      '#9bca63',
      '#fad860',
      '#f3a43b',
      '#60c0dd',
      '#d7504b',
      '#c6e579',
      '#f4e001',
      '#f0805a',
      '#26c0c0'
    ],
    label: {
      color: '#eeeeee'
    }
  },
  map: {
    itemStyle: {
      areaColor: '#dddddd',
      borderColor: '#eeeeee',
      borderWidth: 0.5
    },
    label: {
      color: '#c1232b'
    },
    emphasis: {
      itemStyle: {
        areaColor: '#fe994e',
        borderColor: '#444',
        borderWidth: 1
      },
      label: {
        color: 'rgb(100,0,0)'
      }
    }
  },
  geo: {
    itemStyle: {
      areaColor: '#dddddd',
      borderColor: '#eeeeee',
      borderWidth: 0.5
    },
    label: {
      color: '#c1232b'
    },
    emphasis: {
      itemStyle: {
        areaColor: '#fe994e',
        borderColor: '#444',
        borderWidth: 1
      },
      label: {
        color: 'rgb(100,0,0)'
      }
    }
  },
  categoryAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#27727b'
      }
    },
    axisTick: {
      show: true,
      lineStyle: {
        color: '#27727b'
      }
    },
    axisLabel: {
      show: true,
      color: '#333'
    },
    splitLine: {
      show: false,
      lineStyle: {
        color: ['#ccc']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(250,250,250,0.3)', 'rgba(200,200,200,0.3)']
      }
    }
  },
  valueAxis: {
    axisLine: {
      show: false,
      lineStyle: {
        color: '#333'
      }
    },
    axisTick: {
      show: false,
      lineStyle: {
        color: '#333'
      }
    },
    axisLabel: {
      show: true,
      color: '#333'
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: ['#ccc']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(250,250,250,0.3)', 'rgba(200,200,200,0.3)']
      }
    }
  },
  logAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#27727b'
      }
    },
    axisTick: {
      show: true,
      lineStyle: {
        color: '#333'
      }
    },
    axisLabel: {
      show: true,
      color: '#333'
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: ['#ccc']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(250,250,250,0.3)', 'rgba(200,200,200,0.3)']
      }
    }
  },
  timeAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#27727b'
      }
    },
    axisTick: {
      show: true,
      lineStyle: {
        color: '#333'
      }
    },
    axisLabel: {
      show: true,
      color: '#333'
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: ['#ccc']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(250,250,250,0.3)', 'rgba(200,200,200,0.3)']
      }
    }
  },
  toolbox: {
    iconStyle: {
      borderColor: '#c1232b'
    },
    emphasis: {
      iconStyle: {
        borderColor: '#e87c25'
      }
    }
  },
  legend: {
    textStyle: {
      color: 'rgba(51,51,51,1)'
    }
  },
  tooltip: {
    axisPointer: {
      lineStyle: {
        color: '#27727b',
        width: 1
      },
      crossStyle: {
        color: '#27727b',
        width: 1
      }
    }
  },
  timeline: {
    lineStyle: {
      color: '#293c55',
      width: 1
    },
    itemStyle: {
      color: '#27727b',
      borderWidth: 1
    },
    controlStyle: {
      color: '#27727b',
      borderColor: '#27727b',
      borderWidth: 0.5
    },
    checkpointStyle: {
      color: '#c1232b',
      borderColor: '#c23531'
    },
    label: {
      color: '#293c55'
    },
    emphasis: {
      itemStyle: {
        color: '#72d4e0'
      },
      controlStyle: {
        color: '#27727b',
        borderColor: '#27727b',
        borderWidth: 0.5
      },
      label: {
        color: '#293c55'
      }
    }
  },
  visualMap: {
    color: ['#c1232b', '#fcce10']
  },
  dataZoom: {
    backgroundColor: 'rgba(0,0,0,0)',
    dataBackgroundColor: 'rgba(181,195,52,0.3)',
    fillerColor: 'rgba(181,195,52,0.2)',
    handleColor: '#27727b',
    handleSize: '100%',
    textStyle: {
      color: '#999999'
    }
  },
  markPoint: {
    label: {
      color: '#eeeeee'
    },
    emphasis: {
      label: {
        color: '#eeeeee'
      }
    }
  }
};

const darkThemeJson = {
  color: [
    '#ff6b6b', // Brightened red
    '#4ecdc4', // Lighter teal
    '#ffd166', // Slightly adjusted yellow
    '#ff9f43', // Brighter orange
    '#95d5b2', // Lighter green
    '#ff8c94', // Softer coral
    '#a8e6cf', // Light green
    '#feca57', // Bright yellow
    '#f4a261', // Adjusted orange
    '#72d4e0', // Lighter cyan
    '#ff7675', // Brightened red
    '#b7e4c7', // Soft green
    '#f4e001', // Kept vibrant yellow
    '#f0805a', // Kept orange
    '#26c0c0' // Kept teal
  ],
  backgroundColor: 'transparent', // Dark gray background for dark theme
  textStyle: {
    color: '#e0e0e0' // Light gray for general text readability
  },
  title: {
    textStyle: {
      color: '#4ecdc4' // Lighter teal for title to stand out
    },
    subtextStyle: {
      color: '#b0b0b0' // Slightly darker gray for subtitle
    }
  },
  line: {
    itemStyle: {
      borderWidth: 1,
      borderColor: '#e0e0e0' // Light border for visibility
    },
    lineStyle: {
      width: '3',
      color: '#e0e0e0' // Light line color
    },
    symbolSize: '5',
    symbol: 'emptyCircle',
    smooth: false
  },
  radar: {
    itemStyle: {
      borderWidth: 1,
      borderColor: '#e0e0e0'
    },
    lineStyle: {
      width: '3',
      color: '#e0e0e0'
    },
    symbolSize: '5',
    symbol: 'emptyCircle',
    smooth: false
  },
  bar: {
    itemStyle: {
      barBorderWidth: 0,
      barBorderColor: '#e0e0e0' // Light border for bars
    }
  },
  pie: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#e0e0e0'
    }
  },
  scatter: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#e0e0e0'
    }
  },
  boxplot: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#e0e0e0'
    }
  },
  parallel: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#e0e0e0'
    }
  },
  sankey: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#e0e0e0'
    }
  },
  funnel: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#e0e0e0'
    }
  },
  gauge: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#e0e0e0'
    }
  },
  candlestick: {
    itemStyle: {
      color: '#ff6b6b', // Bright red for positive
      color0: '#95d5b2', // Light green for negative
      borderColor: '#ff6b6b',
      borderColor0: '#95d5b2',
      borderWidth: 1
    }
  },
  graph: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#e0e0e0'
    },
    lineStyle: {
      width: 1,
      color: '#b0b0b0' // Slightly darker gray for lines
    },
    symbolSize: '5',
    symbol: 'emptyCircle',
    smooth: false,
    color: [
      '#ff6b6b',
      '#4ecdc4',
      '#ffd166',
      '#ff9f43',
      '#95d5b2',
      '#ff8c94',
      '#a8e6cf',
      '#feca57',
      '#f4a261',
      '#72d4e0',
      '#ff7675',
      '#b7e4c7',
      '#f4e001',
      '#f0805a',
      '#26c0c0'
    ],
    label: {
      color: '#e0e0e0' // Light label for visibility
    }
  },
  map: {
    itemStyle: {
      areaColor: '#333333', // Darker area for maps
      borderColor: '#b0b0b0',
      borderWidth: 0.5
    },
    label: {
      color: '#ff6b6b' // Bright red for labels
    },
    emphasis: {
      itemStyle: {
        areaColor: '#ff9f43', // Brighter orange for hover
        borderColor: '#e0e0e0',
        borderWidth: 1
      },
      label: {
        color: '#ffffff' // White for emphasis labels
      }
    }
  },
  geo: {
    itemStyle: {
      areaColor: '#333333',
      borderColor: '#b0b0b0',
      borderWidth: 0.5
    },
    label: {
      color: '#ff6b6b'
    },
    emphasis: {
      itemStyle: {
        areaColor: '#ff9f43',
        borderColor: '#e0e0e0',
        borderWidth: 1
      },
      label: {
        color: '#ffffff'
      }
    }
  },
  categoryAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#4ecdc4' // Lighter teal for axis lines
      }
    },
    axisTick: {
      show: true,
      lineStyle: {
        color: '#4ecdc4'
      }
    },
    axisLabel: {
      show: true,
      color: '#e0e0e0' // Light gray for labels
    },
    splitLine: {
      show: false,
      lineStyle: {
        color: ['#555555'] // Darker split lines
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(255,255,255,0.1)', 'rgba(200,200,200,0.1)'] // Subtle split areas
      }
    }
  },
  valueAxis: {
    axisLine: {
      show: false,
      lineStyle: {
        color: '#e0e0e0'
      }
    },
    axisTick: {
      show: false,
      lineStyle: {
        color: '#e0e0e0'
      }
    },
    axisLabel: {
      show: true,
      color: '#e0e0e0'
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: ['#555555']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(255,255,255,0.1)', 'rgba(200,200,200,0.1)']
      }
    }
  },
  logAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#4ecdc4'
      }
    },
    axisTick: {
      show: true,
      lineStyle: {
        color: '#e0e0e0'
      }
    },
    axisLabel: {
      show: true,
      color: '#e0e0e0'
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: ['#555555']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(255,255,255,0.1)', 'rgba(200,200,200,0.1)']
      }
    }
  },
  timeAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#4ecdc4'
      }
    },
    axisTick: {
      show: true,
      lineStyle: {
        color: '#e0e0e0'
      }
    },
    axisLabel: {
      show: true,
      color: '#e0e0e0'
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: ['#555555']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(255,255,255,0.1)', 'rgba(200,200,200,0.1)']
      }
    }
  },
  toolbox: {
    iconStyle: {
      borderColor: '#ff6b6b' // Bright red for toolbox icons
    },
    emphasis: {
      iconStyle: {
        borderColor: '#ff9f43' // Orange for hover
      }
    }
  },
  legend: {
    textStyle: {
      color: '#e0e0e0' // Light gray for legend text
    }
  },
  tooltip: {
    axisPointer: {
      lineStyle: {
        color: '#4ecdc4',
        width: 1
      },
      crossStyle: {
        color: '#4ecdc4',
        width: 1
      }
    }
  },
  timeline: {
    lineStyle: {
      color: '#4ecdc4',
      width: 1
    },
    itemStyle: {
      color: '#4ecdc4',
      borderWidth: 1
    },
    controlStyle: {
      color: '#4ecdc4',
      borderColor: '#4ecdc4',
      borderWidth: 0.5
    },
    checkpointStyle: {
      color: '#ff6b6b',
      borderColor: '#ff7675'
    },
    label: {
      color: '#e0e0e0'
    },
    emphasis: {
      itemStyle: {
        color: '#72d4e0' // Lighter cyan for emphasis
      },
      controlStyle: {
        color: '#4ecdc4',
        borderColor: '#4ecdc4',
        borderWidth: 0.5
      },
      label: {
        color: '#e0e0e0'
      }
    }
  },
  visualMap: {
    color: ['#ff6b6b', '#ffd166'] // Bright red to yellow gradient
  },
  dataZoom: {
    backgroundColor: 'rgba(0,0,0,0.7)', // Darker transparent background
    dataBackgroundColor: 'rgba(95,135,52,0.3)', // Adjusted green
    fillerColor: 'rgba(95,135,52,0.2)',
    handleColor: '#4ecdc4', // Teal for handles
    handleSize: '100%',
    textStyle: {
      color: '#e0e0e0' // Light gray for text
    }
  },
  markPoint: {
    label: {
      color: '#e0e0e0'
    },
    emphasis: {
      label: {
        color: '#ffffff' // White for emphasis
      }
    }
  }
};

// ECharts mavzularini ro'yxatdan o'tkazish
echarts.registerTheme('custom-light-theme', lightThemeJson);
echarts.registerTheme('custom-dark-theme', darkThemeJson);

interface CustomEchartProps {
  option?: any;
  style?: React.CSSProperties;
  showLoading?: boolean;
  loadingOption?: object;
  onEvents?: { [key: string]: Function };
}

const CustomReactEchart: React.FC<CustomEchartProps> = ({
  option,
  showLoading,
  style,
  onEvents,
  ...rest
}) => {
  const { t } = useTranslation();
  const { settings } = useSettingsStore();
  const default_theme = settings?.default_theme || 'blue-theme';

  return (
    <ReactECharts
      option={option}
      theme={default_theme === 'dark-theme' ? 'custom-dark-theme' : 'custom-light-theme'}
      style={{ width: '100%', ...style }}
      showLoading={showLoading}
      onEvents={onEvents}
      loadingOption={{
        text: t('Loading ...'),
        color: '#8400FF', // Asosiy rangga mos
        textColor: default_theme === 'dark-theme' ? '#ffffff' : '#333333',
        maskColor:
          default_theme === 'dark-theme' ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.8)',
        zlevel: 0
      }}
      {...rest}
    />
  );
};

export default CustomReactEchart;
