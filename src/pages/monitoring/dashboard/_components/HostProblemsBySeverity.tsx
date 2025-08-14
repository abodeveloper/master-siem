import { RiPieChartLine } from '@remixicon/react';
import PieChart from 'components/charts/pie/PieChart';
import { t } from 'i18next';
import useHostProblemsBySeverity from '../hooks/useHostProblemsBySeverity';
import CardWrapper from './CardWrapper';
import { useNavigate } from 'react-router-dom';

const HostProblemsBySeverity = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useHostProblemsBySeverity();

  const chartData = Array.isArray(data)
    ? data.map((item: any) => ({
        value: item.count || 0,
        name: item.name
      }))
    : [];

  const chartColor = Array.isArray(data) ? data.map((item: any) => item.color) : [];

  // Define the onClick handler
  const handleChartClick = (params: any) => {
    const { name } = params;

    let severity = null;

    if (name == 'Not classified') {
      severity = 0;
    } else if (name == 'Information') {
      severity = 1;
    } else if (name == 'Warning') {
      severity = 2;
    } else if (name == 'Average') {
      severity = 3;
    } else if (name == 'High') {
      severity = 4;
    } else if (name == 'Disaster') {
      severity = 5;
    }

    navigate(`/monitoring/problems/?severities=${JSON.stringify([severity])}`);
  };

  return (
    <CardWrapper
      title={t('Problems by severity')}
      icon={<RiPieChartLine className="icon" />}
      loading={isLoading}>
      <PieChart
        data={chartData}
        type="doughnut"
        sizeType="full"
        option={{ color: chartColor }}
        onClick={handleChartClick} // Pass the onClick handler
      />
    </CardWrapper>
  );
};

export default HostProblemsBySeverity;
