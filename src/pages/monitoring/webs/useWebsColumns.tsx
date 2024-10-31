import type { MenuProps } from 'antd';
import { Dropdown, Flex, Spin, Tag, Typography, type TableProps } from 'antd';
import ApiService from 'api/ApiService';
import { ScriptMethods } from 'api/Methods';
import useOptions from 'hooks/api/useOptions';
import { get, isLength } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useWebsColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Host', { ns: 'monitoring' }),
        dataIndex: 'hosts',
        render: (hosts) => {
          const host = get(hosts, '[0]', {});
          const items: MenuProps['items'] = [
            {
              key: '1',
              // type: 'group',
              label: 'HOST',
              children: [
                {
                  label: <NavLink to={''}>{t('Inventory', { ns: 'monitoring' })}</NavLink>,
                  key: '1-1'
                },
                {
                  label: <NavLink to={''}>{t('Latest data', { ns: 'monitoring' })}</NavLink>,
                  key: '1-2'
                },
                {
                  label: <NavLink to={''}>{t('Problems', { ns: 'monitoring' })}</NavLink>,
                  key: '1-3'
                },
                {
                  label: <NavLink to={''}>{t('Graphs', { ns: 'monitoring' })}</NavLink>,
                  key: '1-4'
                },
                {
                  label: <NavLink to={''}>{t('Dashboards', { ns: 'monitoring' })}</NavLink>,
                  key: '1-5'
                },
                {
                  label: (
                    <NavLink to={`update/${get(host, 'hostid')}`}>
                      {t('Configuration', { ns: 'monitoring' })}
                    </NavLink>
                  ),
                  key: '1-7'
                }
              ]
            },
            {
              type: 'divider'
            },
            {
              key: '2',
              type: 'group',
              label: 'SCRIPTS',
              children: [
                {
                  label: (
                    <ScriptComponent
                      hostid={get(host, 'hostid')}
                      name={t('Ping', { ns: 'monitoring' })}
                    />
                  ),
                  key: '2-1'
                },
                {
                  label: (
                    <ScriptComponent
                      hostid={get(host, 'hostid')}
                      name={t('Traceroute', { ns: 'monitoring' })}
                    />
                  ),
                  key: '2-2'
                }
              ]
            }
          ];
          return (
            <Dropdown menu={{ items }} trigger={['click']}>
              <a>{get(host, 'name')}</a>
            </Dropdown>
          );
        }
      },
      {
        title: t('Name', { ns: 'configuration' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/templates/update/${get(item, 'templateid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Numbers of steps', { ns: 'monitoring' }),
        dataIndex: 'steps',
        render: (value) => <>{value?.length}</>
      },
      {
        title: t('Last check', { ns: 'monitoring' }),
        dataIndex: 'nextcheck',
        render: (value) => <>{durationCounter(value)}</>
      },
      {
        title: t('Status', { ns: 'monitoring' }),
        dataIndex: 'check_status',
        render: (status) => {
          switch (status) {
            case 'ok':
              return <Tag color="success">{t('OK', { ns: 'monitoring' })}</Tag>;
            case 'failed':
              return <Tag color="error">{t('Failed', { ns: 'monitoring' })}</Tag>;
            case 'unknown':
              return <Tag>{t('Unknown', { ns: 'monitoring' })}</Tag>;
          }
        }
      },
      {
        title: t('Tags', { ns: 'monitoring' }),
        dataIndex: 'tags',
        width: 400,
        render: (tags) => (
          <>
            {tags?.map((item: any, index: number) => (
              <Tag key={index} style={{ marginBottom: '5px' }}>
                {item.tag}: {item.value}
              </Tag>
            ))}
          </>
        )
      }
    ],
    [filters, search]
  );
};

import { Modal } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import { durationCounter } from 'utils/time-formatter';

const ScriptComponent = ({ hostid, name }: { hostid: string; name: string }) => {
  const { t } = useTranslation();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const [modalTitle, setModalTitle] = useState('');

  const handleOk = () => {
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const { data } = useOptions({
    method: ScriptMethods.scriptGet,
    params: {}
  });

  const scriptExecuteMutate = useMutation({
    mutationFn: (values: any) => ApiService.AnyRequest(ScriptMethods.scriptExecute, values),
    onSuccess: (res) => {
      setModalContent(get(res, 'value', ''));
    },
    onError: (error: any) => {
      setModalContent(get(error, 'data'));
    }
  });

  const handleExecute = (hostid: string) => {
    const script = data.find((item) => item.name === name);
    scriptExecuteMutate.mutate({ hostid, scriptid: get(script, 'scriptid') });
    setModalTitle(get(script, 'name'));
    setIsModalVisible(true);
  };

  return (
    <>
      <div onClick={() => handleExecute(hostid)}>{name}</div>
      <Modal
        title={modalTitle}
        open={isModalVisible}
        onCancel={handleCancel}
        footer={[
          <CustomButton key="cancel" onClick={handleCancel}>
            {t('Cancel', { ns: 'common' })}
          </CustomButton>,
          <CustomButton
            key="ok"
            type="primary"
            onClick={handleOk}
            disabled={scriptExecuteMutate.isLoading}
            loading={scriptExecuteMutate.isLoading}>
            {t('OK')}
          </CustomButton>
        ]}>
        <div style={{ padding: '20px 0 10px 0' }}>
          {scriptExecuteMutate.isLoading ? (
            <Flex
              align="center"
              justify="center"
              gap="middle"
              style={{ width: '100%', minHeight: '150px' }}>
              <Spin size="large" />
            </Flex>
          ) : (
            <Typography.Text type={scriptExecuteMutate.isError ? 'danger' : 'success'}>
              {modalContent}
            </Typography.Text>
          )}
        </div>
      </Modal>
    </>
  );
};
