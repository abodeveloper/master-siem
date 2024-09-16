import React from 'react';
import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';

// Define the interface for the props
interface ChartProps {
  option?: any;
  type?: 'full' | 'half';
  data: Array<{ value: number; name: string }>;
}

const DoughnutChart: React.FC<ChartProps> = ({ option, type = 'full', data }) => {
  // Calculate total value for percentage calculation
  const totalValue = data.reduce((sum, item) => sum + item.value, 0);

  // Default chart options
  const defaultOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)' // Show name, value, and percentage
    },
    legend: {
      top: '0',
      orient: 'vertical',
      left: 'left',
      formatter: (name: string) => {
        const item = data.find((d) => d.name === name);
        if (item) {
          // Calculate percentage
          const percentage = (item.value / totalValue) * 100;
          // Determine if percentage should be a whole number or have one decimal place
          const formattedPercentage = Number.isInteger(percentage)
            ? percentage.toFixed(0)
            : percentage.toFixed(1);
          return `${name} - ${item.value} (${formattedPercentage}%)`; // Show legend with value and percentage
        }
        return name;
      }
    },
    series: [
      {
        type: 'pie',
        radius: type === 'full' ? ['40%', '80%'] : ['40%', '70%'],
        center: type === 'full' ? ['50%', '50%'] : ['50%', '70%'],
        startAngle: type === 'full' ? 0 : 180,
        endAngle: type === 'full' ? 360 : 360,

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
        data: [...data] // Data is passed here
      }
    ],
    ...option // Merge additional options
  };

  return <CustomReactEchart option={defaultOption} />;
};

export default DoughnutChart;
