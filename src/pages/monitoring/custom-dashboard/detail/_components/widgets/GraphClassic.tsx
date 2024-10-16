import SiemGraph from 'components/siem-graphs/SiemGraph';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import useGraphClassic from '../hooks/useGraphClassic';

interface PropsInterface {
  widgetData: {
    name: string;
    type: string;
    fields: {
      value: string;
      name: string;
      type: string;
    }[];
  };
  widgetHeigh: string;
}

const GraphClassic: React.FC<PropsInterface> = ({ widgetData, widgetHeigh }) => {
  const { t } = useTranslation();

  const [chartHeight, setChartHeight] = useState(0);

  const { data, isLoading } = useGraphClassic(widgetData);

  useEffect(() => {
    const chart_height = Number(widgetHeigh) - 70;
    setChartHeight(chart_height);
  }, [widgetHeigh]);

  return (
    <>
      {/* {get(data, 'graphtype')}
      {JSON.stringify(data)} */}
      <SiemGraph data={data} height={chartHeight} />
    </>
  );
};

export default GraphClassic;
