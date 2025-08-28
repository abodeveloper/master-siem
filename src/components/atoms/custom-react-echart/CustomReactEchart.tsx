import * as echarts from 'echarts';
import ReactECharts from 'echarts-for-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import useSettingsStore from 'store/useSettingsStore';

// Light theme JSON
const lightThemeJson = {
  color: ['#3fb1e3', '#6be6c1', '#626c91', '#a0a7e6', '#c4ebad', '#96dee8'],
  backgroundColor: 'rgba(252,252,252,0)',
  textStyle: {},
  title: {
    textStyle: {
      color: '#666666'
    },
    subtextStyle: {
      color: '#999999'
    }
  },
  line: {
    itemStyle: {
      borderWidth: 2
    },
    lineStyle: {
      width: '3'
    },
    symbolSize: '8',
    symbol: 'emptyCircle',
    smooth: false
  },
  radar: {
    itemStyle: {
      borderWidth: 2
    },
    lineStyle: {
      width: '3'
    },
    symbolSize: '8',
    symbol: 'emptyCircle',
    smooth: false
  },
  bar: {
    itemStyle: {
      barBorderWidth: 0,
      barBorderColor: '#ccc'
    }
  },
  pie: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#ccc'
    }
  },
  scatter: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#ccc'
    }
  },
  boxplot: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#ccc'
    }
  },
  parallel: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#ccc'
    }
  },
  sankey: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#ccc'
    }
  },
  funnel: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#ccc'
    }
  },
  gauge: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#ccc'
    }
  },
  candlestick: {
    itemStyle: {
      color: '#e6a0d2',
      color0: 'transparent',
      borderColor: '#e6a0d2',
      borderColor0: '#3fb1e3',
      borderWidth: 2
    }
  },
  graph: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#ccc'
    },
    lineStyle: {
      width: 1,
      color: '#cccccc'
    },
    symbolSize: '8',
    symbol: 'emptyCircle',
    smooth: false,
    color: ['#3fb1e3', '#6be6c1', '#626c91', '#a0a7e6', '#c4ebad', '#96dee8'],
    label: {
      color: '#ffffff'
    }
  },
  map: {
    itemStyle: {
      areaColor: '#eeeeee',
      borderColor: '#aaaaaa',
      borderWidth: 0.5
    },
    label: {
      color: '#ffffff'
    },
    emphasis: {
      itemStyle: {
        areaColor: 'rgba(63,177,227,0.25)',
        borderColor: '#3fb1e3',
        borderWidth: 1
      },
      label: {
        color: '#3fb1e3'
      }
    }
  },
  geo: {
    itemStyle: {
      areaColor: '#eeeeee',
      borderColor: '#aaaaaa',
      borderWidth: 0.5
    },
    label: {
      color: '#ffffff'
    },
    emphasis: {
      itemStyle: {
        areaColor: 'rgba(63,177,227,0.25)',
        borderColor: '#3fb1e3',
        borderWidth: 1
      },
      label: {
        color: '#3fb1e3'
      }
    }
  },
  categoryAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#cccccc'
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
      color: '#999999'
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: ['#eeeeee']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(250,250,250,0.05)', 'rgba(200,200,200,0.02)']
      }
    }
  },
  valueAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#cccccc'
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
      color: '#999999'
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: ['#eeeeee']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(250,250,250,0.05)', 'rgba(200,200,200,0.02)']
      }
    }
  },
  logAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#cccccc'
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
      color: '#999999'
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: ['#eeeeee']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(250,250,250,0.05)', 'rgba(200,200,200,0.02)']
      }
    }
  },
  timeAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#cccccc'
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
      color: '#999999'
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: ['#eeeeee']
      }
    },
    splitArea: {
      show: false,
      areaStyle: {
        color: ['rgba(250,250,250,0.05)', 'rgba(200,200,200,0.02)']
      }
    }
  },
  toolbox: {
    iconStyle: {
      borderColor: '#999999'
    },
    emphasis: {
      iconStyle: {
        borderColor: '#666666'
      }
    }
  },
  legend: {
    textStyle: {
      color: '#999999'
    }
  },
  tooltip: {
    axisPointer: {
      lineStyle: {
        color: '#cccccc',
        width: 1
      },
      crossStyle: {
        color: '#cccccc',
        width: 1
      }
    }
  },
  timeline: {
    lineStyle: {
      color: '#626c91',
      width: 1
    },
    itemStyle: {
      color: '#626c91',
      borderWidth: 1
    },
    controlStyle: {
      color: '#626c91',
      borderColor: '#626c91',
      borderWidth: 0.5
    },
    checkpointStyle: {
      color: '#3fb1e3',
      borderColor: '#3fb1e3'
    },
    label: {
      color: '#626c91'
    },
    emphasis: {
      itemStyle: {
        color: '#626c91'
      },
      controlStyle: {
        color: '#626c91',
        borderColor: '#626c91',
        borderWidth: 0.5
      },
      label: {
        color: '#626c91'
      }
    }
  },
  visualMap: {
    color: ['#2a99c9', '#afe8ff']
  },
  dataZoom: {
    backgroundColor: 'rgba(255,255,255,0)',
    dataBackgroundColor: 'rgba(222,222,222,1)',
    fillerColor: 'rgba(114,230,212,0.25)',
    handleColor: '#cccccc',
    handleSize: '100%',
    textStyle: {
      color: '#999999'
    }
  },
  markPoint: {
    label: {
      color: '#ffffff'
    },
    emphasis: {
      label: {
        color: '#ffffff'
      }
    }
  }
};

// Dark theme JSON
const darkThemeJson = {
  color: ['#3fb1e3', '#6be6c1', '#626c91', '#a0a7e6', '#c4ebad', '#96dee8'],
  backgroundColor: 'transparent', // Dark background for contrast
  textStyle: {
    color: '#e0e0e0' // Light gray for readability
  },
  title: {
    textStyle: {
      color: '#e0e0e0' // Light gray for title
    },
    subtextStyle: {
      color: '#b0b0b0' // Slightly darker gray for subtitle
    }
  },
  line: {
    itemStyle: {
      borderWidth: 2,
      borderColor: '#e0e0e0'
    },
    lineStyle: {
      width: '3',
      color: '#e0e0e0'
    },
    symbolSize: '8',
    symbol: 'emptyCircle',
    smooth: false
  },
  radar: {
    itemStyle: {
      borderWidth: 2,
      borderColor: '#e0e0e0'
    },
    lineStyle: {
      width: '3',
      color: '#e0e0e0'
    },
    symbolSize: '8',
    symbol: 'emptyCircle',
    smooth: false
  },
  bar: {
    itemStyle: {
      barBorderWidth: 0,
      barBorderColor: '#e0e0e0'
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
      color: '#e6a0d2',
      color0: 'transparent',
      borderColor: '#e6a0d2',
      borderColor0: '#3fb1e3',
      borderWidth: 2
    }
  },
  graph: {
    itemStyle: {
      borderWidth: 0,
      borderColor: '#e0e0e0'
    },
    lineStyle: {
      width: 1,
      color: '#b0b0b0'
    },
    symbolSize: '8',
    symbol: 'emptyCircle',
    smooth: false,
    color: ['#3fb1e3', '#6be6c1', '#626c91', '#a0a7e6', '#c4ebad', '#96dee8'],
    label: {
      color: '#e0e0e0'
    }
  },
  map: {
    itemStyle: {
      areaColor: '#333333',
      borderColor: '#b0b0b0',
      borderWidth: 0.5
    },
    label: {
      color: '#e0e0e0'
    },
    emphasis: {
      itemStyle: {
        areaColor: 'rgba(63,177,227,0.5)',
        borderColor: '#3fb1e3',
        borderWidth: 1
      },
      label: {
        color: '#ffffff'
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
      color: '#e0e0e0'
    },
    emphasis: {
      itemStyle: {
        areaColor: 'rgba(63,177,227,0.5)',
        borderColor: '#3fb1e3',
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
        color: '#6be6c1' // Using a color from the palette for contrast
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
  valueAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#6be6c1'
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
        color: '#6be6c1'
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
  timeAxis: {
    axisLine: {
      show: true,
      lineStyle: {
        color: '#6be6c1'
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
  toolbox: {
    iconStyle: {
      borderColor: '#3fb1e3'
    },
    emphasis: {
      iconStyle: {
        borderColor: '#6be6c1'
      }
    }
  },
  legend: {
    textStyle: {
      color: '#e0e0e0'
    }
  },
  tooltip: {
    axisPointer: {
      lineStyle: {
        color: '#6be6c1',
        width: 1
      },
      crossStyle: {
        color: '#6be6c1',
        width: 1
      }
    }
  },
  timeline: {
    lineStyle: {
      color: '#626c91',
      width: 1
    },
    itemStyle: {
      color: '#626c91',
      borderWidth: 1
    },
    controlStyle: {
      color: '#626c91',
      borderColor: '#626c91',
      borderWidth: 0.5
    },
    checkpointStyle: {
      color: '#3fb1e3',
      borderColor: '#3fb1e3'
    },
    label: {
      color: '#e0e0e0'
    },
    emphasis: {
      itemStyle: {
        color: '#6be6c1'
      },
      controlStyle: {
        color: '#6be6c1',
        borderColor: '#6be6c1',
        borderWidth: 0.5
      },
      label: {
        color: '#e0e0e0'
      }
    }
  },
  visualMap: {
    color: ['#2a99c9', '#afe8ff']
  },
  dataZoom: {
    backgroundColor: 'rgba(30,30,30,0.7)',
    dataBackgroundColor: 'rgba(95,135,52,0.3)',
    fillerColor: 'rgba(114,230,212,0.25)',
    handleColor: '#6be6c1',
    handleSize: '100%',
    textStyle: {
      color: '#e0e0e0'
    }
  },
  markPoint: {
    label: {
      color: '#e0e0e0'
    },
    emphasis: {
      label: {
        color: '#ffffff'
      }
    }
  }
};

// ECharts themes registration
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
        color: '#3fb1e3', // Updated to match new theme's primary color
        textColor: default_theme === 'dark-theme' ? '#e0e0e0' : '#666666',
        maskColor: default_theme === 'dark-theme' ? 'rgba(30,30,30,0.8)' : 'rgba(252,252,252,0.8)',
        zlevel: 0
      }}
      {...rest}
    />
  );
};

export default CustomReactEchart;
