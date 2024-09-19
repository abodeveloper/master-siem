import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';
import React from 'react';

// Define the interface for the props
interface ChartProps {
  option?: any;
  seriesName?: string;
  data: Array<{ value: number; category: string }>;
  style?: React.CSSProperties;
}

const BarChart: React.FC<ChartProps> = ({ option, seriesName, data, style }) => {
  const defaultOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      top: '2%',
      left: '0%',
      right: '0%',
      bottom: '0%',
      containLabel: true
    },
    xAxis: [
      {
        type: 'category',
        data: data.map((item) => item.category),
        axisTick: {
          alignWithLabel: true
        }
      }
    ],
    yAxis: [
      {
        type: 'value'
      }
    ],
    series: [
      {
        name: seriesName,
        type: 'bar',
        barWidth: '60%',
        data: data.map((item) => item.value)
      }
    ],
    ...option
  };

  return <CustomReactEchart option={defaultOption} style={{ height: '400px', ...style }} />;
};

export default BarChart;
