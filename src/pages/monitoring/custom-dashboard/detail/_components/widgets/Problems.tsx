import { Table } from 'antd';
import { useProblemsColumns } from 'pages/monitoring/problems/useProblemsColumns';
import React from 'react';
import useProblems from '../hooks/useProblems';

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

const Problems: React.FC<PropsInterface> = ({ widgetData }) => {
  const { data, isLoading } = useProblems(widgetData);

  const DATA_COLUMNS = useProblemsColumns({});

  return (
    <Table
      rowKey={'eventid'}
      columns={DATA_COLUMNS}
      dataSource={data}
      loading={isLoading}
      pagination={false}
    />
  );
};

export default Problems;
