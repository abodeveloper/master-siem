import { Skeleton } from 'antd';
import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import useScanHistory from '../../hooks/useScanHistory';
import CardWrapper from '../CardWrapper';

interface PropsInterface {
  rangeFields: {
    time_from: string | number;
    time_till: string | number;
  };
}

const ScanHistory: React.FC<PropsInterface> = ({ rangeFields }) => {
  const { t } = useTranslation();
  const { data, isLoading } = useScanHistory(rangeFields);

  const vulnerabilities = get(data, 'vulnerabilities', []);
  const risk_scores = get(data, 'risk_scores', []);
  const days = get(data, 'days', []);

  // Format numbers to avoid floating-point precision issues
  const formatNumber = (num: number) => Number(num.toFixed(2));

  // Prepare chart options dynamically based on API data or default values
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: [
        t('Detected Vulnerabilities', { ns: 'monitoring' }),
        t('Risk Score', { ns: 'monitoring' })
      ]
    },
    grid: {
      left: '0%', // Chap chetdan masofa (kichikroq qilish uchun)
      right: '0%', // O'ng chetdan masofa (kichikroq qilish uchun)
      top: '10%', // Yuqoridan masofa
      bottom: '0%', // Pastdan masofa
      containLabel: true // Belgilarni to'liq ko'rsatish uchun
    },
    xAxis: {
      type: 'category',
      data: days,
      boundaryGap: false,
      axisLabel: {
        margin: 20, // Belgilarning pastki chegaradan uzoqlashishi uchun masofa
        align: 'center' // Belgilarni markazlash
      }
    },
    yAxis: [
      {
        type: 'value',
        min: vulnerabilities.length ? formatNumber(Math.min(...vulnerabilities) * 0.9) : 0,
        max: vulnerabilities.length ? formatNumber(Math.max(...vulnerabilities) * 1.1) : 450, // Adjusted max
        position: 'left',
        axisLabel: {
          formatter: (value: number) => formatNumber(value) // Format y-axis labels
        },
        boundaryGap: [0, 0]
      },
      {
        type: 'value',
        min: risk_scores.length ? formatNumber(Math.min(...risk_scores) * 0.9) : 0,
        max: risk_scores.length ? formatNumber(Math.max(...risk_scores) * 1.1) : 65, // Adjusted max
        position: 'right',
        axisLabel: {
          formatter: (value: number) => formatNumber(value) // Format y-axis labels
        },
        boundaryGap: [0, 0]
      }
    ],
    series: [
      {
        name: t('Detected Vulnerabilities', { ns: 'monitoring' }),
        type: 'line',
        data: vulnerabilities,
        yAxisIndex: 0,
        color: '#1890ff'
      },
      {
        name: t('Risk Score', { ns: 'monitoring' }),
        type: 'line',
        data: risk_scores,
        yAxisIndex: 1,
        color: '#ff4d4f'
      }
    ]
  };

  return (
    <CardWrapper
      title={t('Scan History & Trends', { ns: 'monitoring' })}
      description={t('Vulnerability trends over time', { ns: 'monitoring' })}
      loading={isLoading}>
      {isLoading ? (
        <Skeleton.Input active size="small" block style={{ height: '400px' }} />
      ) : (
        <CustomReactEchart option={option} style={{ height: '400px' }} />
      )}
    </CardWrapper>
  );
};

export default ScanHistory;
