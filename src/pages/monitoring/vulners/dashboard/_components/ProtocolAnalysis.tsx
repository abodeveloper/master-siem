import { RiPieChartLine } from '@remixicon/react';
import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';
import { useTranslation } from 'react-i18next';
import useProtocolAnalysis from '../hooks/useProtocolAnalysis';
import CardWrapper from './CardWrapper';

interface PropsInterface {
  rangeFields: {
    time_from: string | number;
    time_till: string | number;
  };
}

const ProtocolAnalysis: React.FC<PropsInterface> = ({ rangeFields }) => {
  const { t } = useTranslation();
  const { data, isLoading } = useProtocolAnalysis(rangeFields);

  // ❗️To'g'ri formatdagi chart ma'lumotlarini ajratib olish
  const chartData = Array.isArray(data) ? data : [];

  const totalValue = chartData.reduce((sum, item) => sum + (item?.value || 0), 0);

  const defaultOptionDoughnut = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)',
      textStyle: {
        fontFamily: 'Inter'
      }
    },
    legend: {
      type: 'plain',
      orient: 'vertical', // Legendni vertikal qilish
      right: '0%', // Legendni o'ngga joylashtirish
      top: 'center', // Vertikal markazga joylashtirish
      width: '25%', // Legendning kengligi
      textStyle: {
        fontFamily: 'Inter',
        overflow: 'break'
      },
      formatter: (name: string) => {
        const item = chartData.find((d) => d.name === name);
        if (item) {
          const percentage = (item.value / totalValue) * 100;
          const formattedPercentage = Number.isInteger(percentage)
            ? percentage.toFixed(0)
            : percentage.toFixed(1);
          return `${name} - ${item.value} (${formattedPercentage}%)`;
        }
        return name;
      },
      itemGap: 12,
      itemWidth: 14,
      itemHeight: 14
    },
    grid: {
      containLabel: true
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '80%'],
        center: ['25%', '50%'], // Pie chartni chapga markazlashtirish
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
        data: chartData
      }
    ]
  };

  return (
    <CardWrapper
      title={t('Protocol analysis', { ns: 'monitoring' })}
      description={t('Network protocols distribution', { ns: 'monitoring' })}
      icon={<RiPieChartLine className="icon" />}
      loading={isLoading}>
      <CustomReactEchart option={defaultOptionDoughnut} style={{ height: '400px' }} />
    </CardWrapper>
  );
};

export default ProtocolAnalysis;
