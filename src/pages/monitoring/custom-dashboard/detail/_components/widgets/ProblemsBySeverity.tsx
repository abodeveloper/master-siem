import React from 'react';
import useProblemsBySeverity from '../hooks/useProblemsBySeverity';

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

const ProblemsBySeverity: React.FC<PropsInterface> = ({ widgetData }) => {
  const { data, isLoading } = useProblemsBySeverity(widgetData);

  return <div>{isLoading ? 'Loading' : JSON.stringify(widgetData)}</div>;
};

export default ProblemsBySeverity;
