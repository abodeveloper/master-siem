import {
  RiArrowDownSFill,
  RiArrowUpSFill,
  RiChat1Line,
  RiCloseCircleLine,
  RiErrorWarningLine,
  RiUserUnfollowLine
} from '@remixicon/react';
import { Flex, Popover, Space, Table, Tag, type TableProps } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { durationCounter, formatDateTime } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useProblemsColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Time'),
        dataIndex: 'clock',
        key: 'clock',
        width: '10%',
        sorter: true,
        defaultSortOrder: `${findSortOrderIndex('clock', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        // sortOrder: `${findSortOrderIndex('clock', filters)}` as 'ascend' | 'descend' | undefined,
        render: (clock, row) => (
          <NavLink to={`/monitoring/problems/${get(row, 'eventid')}`}>
            {formatDateTime(clock)}
          </NavLink>
        )
      },
      {
        title: t('Severity'),
        dataIndex: 'severity',
        render: (severity) => <SeverityTag severity={severity} />
      },
      {
        title: t('Host'),
        dataIndex: 'hosts',
        render: (hosts) => <>{get(hosts[0], 'name', '')}</>
      },
      {
        title: t('Problem'),
        dataIndex: 'name',
        key: 'name',
        // sorter: true,
        // defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
        //   | 'ascend'
        //   | 'descend'
        //   | undefined,
        render: (name, item) => (
          <>
            {name}
            {/* <NavLink to={`/monitoring/latest-data/${get(item, 'items[0].itemid')}?activeTab=1`}>
              {t('Graph' )}
            </NavLink>{' '}
            {JSON.stringify(item.items)} */}
          </>
        )
      },
      {
        title: t('Duration'),
        dataIndex: 'status',
        render: (value, row) => <>{durationCounter(row.clock)}</>
      },
      {
        title: t('Ack'),
        dataIndex: 'acknowledged',
        render: (acknowledged, row) => (
          <>
            {acknowledged == '1' ? (
              <Tag color="success">{t('Yes')}</Tag>
            ) : (
              <Tag color="error">{t('No')}</Tag>
            )}
          </>
        )
      },
      {
        title: t('Actions'),
        dataIndex: 'acknowledges',
        render: (acknowledges) => {
          const getActionIcons = (action: number, item: any) => {
            const items: React.ReactNode[] = [];

            const renderTag = (color: string, icon: React.ReactNode, text: string) => (
              <Tag color={color}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {icon}
                  {text}
                </span>
              </Tag>
            );

            if ((action & 1) === 1) {
              items.push(renderTag('error', <RiCloseCircleLine />, t('Close problem')));
            }

            if ((action & 2) === 2) {
              items.push(renderTag('blue', <RiErrorWarningLine />, t('Acknowledge event')));
            }

            if ((action & 4) === 4) {
              items.push(renderTag('magenta', <RiChat1Line />, t('Add message')));
            }

            if ((action & 8) === 8) {
              const old_severity = Number(get(item, 'old_severity', 0));
              const new_severity = Number(get(item, 'new_severity', 0));

              const isIncreased = new_severity > old_severity;
              const isDecreased = new_severity < old_severity;

              items.push(
                renderTag(
                  isIncreased ? 'red' : isDecreased ? 'green' : 'default',
                  isIncreased ? <RiArrowUpSFill /> : isDecreased ? <RiArrowDownSFill /> : null,
                  t('Change severity')
                )
              );
            }

            if ((action & 16) === 16) {
              items.push(renderTag('purple', <RiUserUnfollowLine />, t('Unacknowledge event')));
            }

            return <Space wrap>{items}</Space>;
          };

          // helper function
          const hasAction = (action: number, flag: number) => (Number(action) & flag) === flag;

          // faqat message bo'lganlarini olish
          const message_actions = acknowledges?.filter((item) => hasAction(item.action, 4));

          const change_severities = acknowledges?.filter((item) => hasAction(item.action, 8));

          const message_columns = [
            {
              title: t('Time'),
              dataIndex: 'clock',
              render: (clock) => <div>{formatDateTime(clock)}</div>
            },
            {
              title: t('User'),
              dataIndex: 'username',
              render: (username, item) => (
                <div>
                  {username} ({get(item, 'name')} {get(item, 'surname')})
                </div>
              )
            },
            {
              title: t('Message'),
              dataIndex: 'message'
            }
          ];

          const messageTooltipContent = (
            <Table
              style={{ width: '100%' }}
              dataSource={message_actions}
              columns={message_columns}
              pagination={false}
              rowKey="acknowledgeid"
            />
          );

          const change_severities_columns = [
            {
              title: t('Time'),
              dataIndex: 'clock',
              render: (clock) => <div>{formatDateTime(clock)}</div>
            },
            {
              title: t('User'),
              dataIndex: 'username',
              render: (username, item) => (
                <div>
                  {username} ({get(item, 'name')} {get(item, 'surname')})
                </div>
              )
            },
            {
              title: t('Severity changes'),
              dataIndex: 'message',
              render: (_, item) => {
                const old_severity = get(item, 'old_severity', null);
                const new_severity = get(item, 'new_severity', null);

                const getSeverityLabel = (severity: string) => {
                  switch (severity) {
                    case '0':
                      return t('Not classified');
                    case '1':
                      return t('Information');
                    case '2':
                      return t('Warning');
                    case '3':
                      return t('Average');
                    case '4':
                      return t('High');
                    case '5':
                      return t('Disaster');
                    default:
                      return t('Unknown');
                  }
                };

                return (
                  <div>
                    {`${getSeverityLabel(old_severity)} => ${getSeverityLabel(new_severity)}`}
                  </div>
                );
              }
            }
          ];

          const changeSeveritiesTooltipContent = (
            <Table
              style={{ width: '100%' }}
              dataSource={change_severities}
              columns={change_severities_columns}
              pagination={false}
              rowKey="acknowledgeid"
            />
          );

          const all_data_columns = [
            {
              title: t('Time'),
              dataIndex: 'clock',
              render: (clock) => <div>{formatDateTime(clock)}</div>
            },
            {
              title: t('User'),
              dataIndex: 'username',
              render: (username, item) => (
                <div>
                  {username} ({get(item, 'name')} {get(item, 'surname')})
                </div>
              )
            },
            {
              title: t('Action'),
              dataIndex: 'action',
              render: (action, item) => getActionIcons(Number(action), item)
            },
            {
              title: t('Message'),
              dataIndex: 'message'
            }
          ];

          const allDataTooltipContent = (
            <Table
              style={{ width: '100%' }}
              dataSource={acknowledges}
              columns={all_data_columns}
              pagination={false}
              rowKey="acknowledgeid"
            />
          );

          const last_severity_changed = change_severities[0];

          const old_severity = Number(get(last_severity_changed, 'old_severity', 0));
          const new_severity = Number(get(last_severity_changed, 'new_severity', 0));

          const isIncreased = new_severity > old_severity;

          return (
            <Flex align="center" justify="center" gap={'10px'}>
              {message_actions.length > 0 && (
                <Popover content={messageTooltipContent}>
                  <Tag
                    color="magenta"
                    style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                    icon={<RiChat1Line size={20} />}>
                    {message_actions.length}
                  </Tag>
                </Popover>
              )}
              {change_severities.length > 0 && (
                <Popover content={changeSeveritiesTooltipContent}>
                  <Tag
                    style={{ display: 'flex', alignItems: 'center' }}
                    color={isIncreased ? 'error' : 'success'}
                    icon={isIncreased ? <RiArrowUpSFill /> : <RiArrowDownSFill />}></Tag>
                </Popover>
              )}

              {acknowledges.length > 0 && (
                <Popover content={allDataTooltipContent}>
                  <Tag>
                    {t('All')} ({acknowledges.length})
                  </Tag>
                </Popover>
              )}
            </Flex>
          );
        }
      },
      {
        title: t('Tags'),
        dataIndex: 'tags',
        width: 400,
        render: (tags) => (
          <>
            {tags.map((item: any, index: number) => (
              <Tag key={index} style={{ marginBottom: '5px' }}>
                {item.tag}: {item.value}
              </Tag>
            ))}
          </>
        )
      }
    ],
    [defaultFilters]
  );
};

export const SeverityTag = ({ severity }: { severity: string }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity });
  return <Tag color={severityColor}>{severityName}</Tag>;
};
