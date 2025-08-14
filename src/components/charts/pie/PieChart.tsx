import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';
import React from 'react';

// Define the interface for the props
interface ChartProps {
  option?: any;
  type?: 'basic' | 'doughnut' | 'nightigale';
  sizeType?: 'full' | 'half';
  data: Array<{ value: number; name: string }>;
  style?: React.CSSProperties;
  onClick?: (params: any) => void;
}

const PieChart: React.FC<ChartProps> = ({
  option,
  type = 'basic',
  sizeType = 'full',
  data,
  style,
  onClick
}) => {
  // Calculate total value for percentage calculation
  const totalValue = data.reduce((sum, item) => sum + item.value, 0);

  const onEvents = onClick ? { click: onClick } : undefined;

  const defaultOptionBasic = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)', // Show name, value, and percentage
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
        //fontSize: 14
        //color: 'red'
      },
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
        radius: sizeType === 'full' ? ['0', '80%'] : ['0', '70%'],
        center: sizeType === 'full' ? ['50%', '50%'] : ['50%', '70%'],
        startAngle: sizeType === 'full' ? 0 : 180,
        endAngle: sizeType === 'full' ? 360 : 360,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 4
        },
        label: {
          show: false
        },
        data: [...data],
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold',
            fontFamily: 'Inter'
          }
        }
      }
    ],
    ...option
  };

  const defaultOptionDoughnut = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)', // Show name, value, and percentage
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
        //fontSize: 14
        //color: 'red'
      },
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
        radius: sizeType === 'full' ? ['40%', '80%'] : ['40%', '70%'],
        center: sizeType === 'full' ? ['50%', '50%'] : ['50%', '70%'],
        startAngle: sizeType === 'full' ? 0 : 180,
        endAngle: sizeType === 'full' ? 360 : 360,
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
        data: [...data]
      }
    ],
    ...option // Merge additional options
  };

  const defaultOptionNightigale = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)', // Show name, value, and percentage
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
        //fontSize: 14
        //color: 'red'
      },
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
    // toolbox: {
    //   show: true,
    //   feature: {
    //     mark: { show: true },
    //     dataView: { show: true, readOnly: false },
    //     restore: { show: true },
    //     saveAsImage: { show: true }
    //   }
    // },
    series: [
      {
        type: 'pie',
        radius: sizeType === 'full' ? ['0', '80%'] : ['0', '70%'],
        center: sizeType === 'full' ? ['50%', '50%'] : ['50%', '70%'],
        startAngle: sizeType === 'full' ? 0 : 180,
        endAngle: sizeType === 'full' ? 360 : 360,
        roseType: 'radius',
        itemStyle: {
          borderRadius: 5,
          borderColor: '#fff',
          borderWidth: 4
        },
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold',
            fontFamily: 'Inter'
          }
        },
        data: [...data]
      }
    ],
    ...option // Merge additional options
  };

  return (
    <CustomReactEchart
      option={
        type === 'basic'
          ? defaultOptionBasic
          : type === 'doughnut'
            ? defaultOptionDoughnut
            : defaultOptionNightigale
      }
      style={{ height: '300px', ...style }}
      onEvents={onEvents}
    />
  );
};

export default PieChart;
