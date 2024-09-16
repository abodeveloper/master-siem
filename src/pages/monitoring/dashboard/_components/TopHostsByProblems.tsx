import { RiTableAltLine } from '@remixicon/react';
import { Tag } from 'antd';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import useTopHostsByProblems from '../hooks/useTopHostsByProblems';
import CardWrapper from './CardWrapper';

const TopHostsByProblems = () => {
  const { t } = useTranslation();

  const { data, isLoading } = useTopHostsByProblems();

  const columns = [
    {
      title: t('№', { ns: 'monitoring' }),
      dataIndex: 'status',
      width: '5%',
      render: (_: any, item: any, index: number) => {
        return <>{index + 1}</>;
      }
    },
    {
      title: t('Name', { ns: 'configuration' }),
      dataIndex: 'name',
      render: (name: string, item: any) => {
        return (
          <>
            <Link
              to={{
                pathname: '/monitoring/problems',
                search: `?hostids=${JSON.stringify([item.hostid])}`
              }}>
              {name}
            </Link>
          </>
        );
      }
    },
    {
      title: t('Count of problems', { ns: 'monitoring' }),
      dataIndex: 'cnt'
    },
    {
      title: t('Status', { ns: 'monitoring' }),
      dataIndex: 'status',
      render: (status: string) => {
        switch (status) {
          case '0':
            return <Tag color="green">{t('Enabled', { ns: 'monitoring' })}</Tag>;
          case '1':
            return <Tag color="red">{t('Disabled', { ns: 'monitoring' })}</Tag>;
        }
      }
    }
  ];

  return (
    <CardWrapper
      title={t('Top hosts by count of problems', { ns: 'monitoring' })}
      icon={<RiTableAltLine className="icon" />}
      loading={isLoading}>
      <CustomDataTable
        rowKey={'hostid'}
        columns={columns}
        dataSource={[...data].sort((a, b) => b.cnt - a.cnt)}
        loading={isLoading}
        pagination={false}
        bordered={false}
      />
    </CardWrapper>
  );
};

export default TopHostsByProblems;
