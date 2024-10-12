import React from 'react';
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
}

const GraphClassic: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  const { data, isLoading } = useGraphClassic(widgetData);

  console.log(data);

  return <>{JSON.stringify(data)}</>;
};

export default GraphClassic;
