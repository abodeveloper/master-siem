import { Flex, Typography, type TableProps } from 'antd';
import {
  DiscoveryRuleMethods,
  HostGroupMethods,
  HostMethods,
  MediaTypeMethods,
  ProxyMethods,
  TemplateMethods,
  TriggerMethods,
  UserGroupMethods,
  UserMethods
} from 'api/Methods';
import useOptions from 'hooks/api/useOptions';
import useSeverity from 'hooks/options/useSeverity';
import { get, isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { findSortOrderIndex, getLabelFromValue } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useActionColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { eventsource } = useParams();
  const { t } = useTranslation();

  const OPERATOR_TYPES = [
    { label: t('equals'), value: '0' },
    { label: t('does not equal'), value: '1' },
    { label: t('contains'), value: '2' },
    { label: t('does not contain'), value: '3' },
    { label: t('in'), value: '4' },
    { label: t('is greater than or equals'), value: '5' },
    { label: t('is less than or equals'), value: '6' },
    { label: t('not in'), value: '7' },
    { label: t('matches'), value: '8' },
    { label: t('does not match'), value: '9' },
    { label: t('Yes'), value: '10' },
    { label: t('No'), value: '11' }
  ];

  const CONDITION_TYPE_OPTIONS = [
    { label: t('Trigger name'), value: '3' },
    { label: t('Trigger'), value: '2' },
    { label: t('Trigger severity'), value: '4' },
    { label: t('Host'), value: '1' },
    { label: t('Host group'), value: '0' },
    { label: t('Problem is suppressed'), value: '16' },
    { label: t('Tag name'), value: '25' },
    { label: t('Tag value'), value: '26' },
    { label: t('Template'), value: '13' },
    { label: t('Time period'), value: '6' },
    { label: t('Host IP'), value: '7' },
    { label: t('Discovery check'), value: '19' },
    { label: t('Discovery object'), value: '21' },
    { label: t('Discovery rule'), value: '18' },
    { label: t('Discovery status'), value: '10' },
    { label: t('Proxy'), value: '20' },
    { label: t('Received value'), value: '12' },
    { label: t('Service port'), value: '9' },
    { label: t('Service type'), value: '8' },
    { label: t('Uptime / Downtime'), value: '11' },
    { label: t('Host name'), value: '22' },
    { label: t('Host metadata'), value: '24' },
    { label: t('Event type'), value: '23' }
  ];

  const { options: HOST_GROUP_OPTIONS } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: {
      output: ['name', 'groupid']
    },
    options: { label: 'name', value: 'groupid' },
    enabled: eventsource == '0' || eventsource == '3' || eventsource == '1' || eventsource == '2'
  });

  const { options: HOST_OPTIONS } = useOptions({
    method: HostMethods.hostGet,
    params: {
      output: ['name', 'hostid'],
      selectGroups: ['name', 'groupid']
    },
    options: { label: 'name', value: 'hostid' },
    enabled: eventsource == '0' || eventsource == '3' || eventsource == '1' || eventsource == '2'
  });

  const { options: TRIGGER_OPTIONS } = useOptions({
    method: TriggerMethods.triggerGet,
    params: {
      output: ['description', 'triggerid', 'status', 'priority'],
      selectHosts: ['name', 'hostid']
    },
    options: { label: 'description', value: 'triggerid' },
    enabled: eventsource == '0'
  });

  const { options: TEMPLATE_OPTIONS } = useOptions({
    method: TemplateMethods.templateGet,
    params: {
      output: ['name', 'templateid'],
      selectGroups: ['name', 'groupid']
    },
    options: { label: 'name', value: 'templateid' },
    enabled: eventsource == '0' || eventsource == '3' || eventsource == '1' || eventsource == '2'
  });

  const { options: DISCOVERY_CHECK_OPTIONS } = useOptions({
    method: 'dcheck.get',
    params: {
      output: ['dcheckid'],
      selectDRules: ['name']
    },
    options: { label: 'drules[0].name', value: 'dcheckid' },
    enabled: eventsource == '1'
  });

  const { options: DISCOVERY_RULE_OPTIONS } = useOptions({
    method: DiscoveryRuleMethods.dRuleGet,
    params: {
      output: ['name', 'druleid']
    },
    options: { label: 'name', value: 'druleid' },
    enabled: eventsource == '1'
  });

  const { options: PROXY_OPTIONS } = useOptions({
    method: ProxyMethods.proxyGet,
    params: {
      output: ['host', 'proxyid']
    },
    options: { label: 'host', value: 'hostid' },
    enabled: eventsource == '1' || eventsource == '2'
  });

  const SEVERITY_OPTIONS = useSeverity();

  const DISCOVERY_OBJECT_OPTIONS = [
    { label: t('Device'), value: '0' },
    { label: t('Service'), value: '1' }
  ];

  const DISCOVERY_STATUS_OPTIONS = [
    { label: t('Up'), value: '0' },
    { label: t('Down'), value: '1' },
    { label: t('Discovered'), value: '2' },
    { label: t('Lost'), value: '3' }
  ];

  const SERVICE_TYPE_OPTIONS = [
    { label: 'FTP', value: '0' },
    { label: 'HTTP', value: '1' },
    { label: 'HTTPS', value: '2' },
    { label: 'ICMP ping', value: '3' },
    { label: 'IMAP', value: '4' },
    { label: 'LDAP', value: '5' },
    { label: 'NNTP', value: '6' },
    { label: 'POP', value: '7' },
    { label: 'SMTP', value: '8' },
    { label: 'SNMPv1 agent', value: '9' },
    { label: 'SNMPv2 agent', value: '10' },
    { label: 'SNMPv3 agent', value: '11' },
    { label: 'SSH', value: '12' },
    { label: 'TCP', value: '13' },
    { label: 'Telnet', value: '14' }
  ];

  const EVENT_TYPE_OPTIONS = [
    { label: t('Item in "not supported" state'), value: '0' },
    { label: t('Low-level discovery rule in "not supported" state'), value: '2' },
    { label: t('Trigger in "unknown" state'), value: '4' }
  ];

  // OPERATIONS

  const OPERATION_TYPES: Record<number, { label: string; value: string }[]> = {
    0: [{ label: t('Send message'), value: '0' }],
    1: [
      { label: t('Send message'), value: '0' },
      { label: t('Add host'), value: '2' },
      { label: t('Remove host'), value: '3' },
      { label: t('Add to host group'), value: '4' },
      { label: t('Remove from host group'), value: '5' },
      { label: t('Link to template'), value: '6' },
      { label: t('Unlink from template'), value: '7' },
      { label: t('Enable host'), value: '8' },
      { label: t('Disable host'), value: '9' },
      { label: t('Set host inventory mode'), value: '10' }
    ],
    2: [
      { label: t('Send message'), value: '0' },
      { label: t('Add host'), value: '2' },
      { label: t('Remove host'), value: '3' },
      { label: t('Add to host group'), value: '4' },
      { label: t('Remove from host group'), value: '5' },
      { label: t('Link to template'), value: '6' },
      { label: t('Unlink from template'), value: '7' },
      { label: t('Enable host'), value: '8' },
      { label: t('Disable host'), value: '9' },
      { label: t('Set host inventory mode'), value: '10' }
    ],
    3: [{ label: t('Send message'), value: '0' }]
  };

  const OPERATION_TYPE_OPTIONS = OPERATION_TYPES[Number(eventsource)];

  const { options: USER_GROUP_OPTIONS } = useOptions({
    method: UserGroupMethods.userGroupGet,
    params: {
      output: ['name', 'usrgrpid']
    },
    options: { label: 'name', value: 'usrgrpid' }
  });

  const { options: USER_OPTIONS } = useOptions({
    method: UserMethods.userGet,
    params: {
      output: ['name', 'userid', 'username', 'surname']
    },
    options: { label: 'username', value: 'userid' }
  });

  const { options: MEDIA_TYPE_OPTIONS } = useOptions({
    method: MediaTypeMethods.mediaTypeGet,
    params: {
      output: ['name', 'mediatypeid']
    },
    options: { label: 'name', value: 'mediatypeid' }
  });

  const INVENTORY_MODE_OPTIONS = [
    {
      label: t('Manual'),
      value: '0'
    },
    {
      label: t('Automatic'),
      value: '1'
    }
  ];

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'configuration' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/actions/${get(item, 'eventsource', '0')}/update/${get(item, 'actionid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Conditions', { ns: 'configuration' }),
        dataIndex: 'filter',
        render: (filter) => {
          const conditions = get(filter, 'conditions', []);

          return (
            <>
              {conditions?.map((item: Record<string, any>) => {
                const conditiontype = get(item, 'conditiontype');
                const operator = get(item, 'operator');
                const value = get(item, 'value');
                const value2 = get(item, 'value2');

                switch (Number(conditiontype)) {
                  case 0:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(HOST_GROUP_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 1:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(HOST_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 2:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(TRIGGER_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 3:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>{value}</Typography.Text>
                      </Flex>
                    );
                  case 4:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(SEVERITY_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 6:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>{value}</Typography.Text>
                      </Flex>
                    );
                  case 13:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(TEMPLATE_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 25:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>{value}</Typography.Text>
                      </Flex>
                    );
                  case 26:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>{value}</Typography.Text>
                      </Flex>
                    );
                  case 7:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>{value}</Typography.Text>
                      </Flex>
                    );
                  case 21:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(DISCOVERY_OBJECT_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 19:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(DISCOVERY_CHECK_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 18:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(DISCOVERY_RULE_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 10:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(DISCOVERY_STATUS_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 20:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(PROXY_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 8:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(SERVICE_TYPE_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 23:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>
                          {getLabelFromValue(EVENT_TYPE_OPTIONS, value)}
                        </Typography.Text>
                      </Flex>
                    );
                  default:
                    return (
                      <Flex align="center" gap={'5px'}>
                        <Typography.Text>
                          {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                        </Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                        </Typography.Text>
                        <Typography.Text italic>{value}</Typography.Text>
                      </Flex>
                    );
                }
              })}
            </>
          );
        }
      },
      {
        title: t('Operations', { ns: 'configuration' }),
        dataIndex: 'operations',
        render: (operations) => {
          return (
            <>
              {operations?.map((item: Record<string, any>) => {
                const operationtype = get(item, 'operationtype');

                const opmessage_grp = get(item, 'opmessage_grp', []).map((item: object) => {
                  return get(item, 'usrgrpid');
                });

                const opmessage_usr = get(item, 'opmessage_usr', []).map((item: object) => {
                  return get(item, 'userid');
                });

                const opgroup = get(item, 'opgroup', []).map((item: object) => {
                  return get(item, 'groupid');
                });

                const opcommand_hst = get(item, 'opcommand_hst', []).map((item: object) => {
                  return get(item, 'hostid');
                });

                const optemplate = get(item, 'optemplate', []).map((item: object) => {
                  return get(item, 'templateid');
                });

                const mediatypeid = get(item, 'opmessage.mediatypeid');
                const opinventory = get(item, 'opinventory.inventory_mode');

                switch (Number(operationtype)) {
                  case 0:
                    return (
                      <Flex gap={'10px'} vertical>
                        {!isEmpty(opmessage_grp) && (
                          <Flex align="center" gap={'10px'}>
                            <Typography.Text strong>
                              {t('Send message to user groups')}:
                            </Typography.Text>
                            <Typography.Text>
                              {getLabelFromValue(USER_GROUP_OPTIONS, opmessage_grp)}
                            </Typography.Text>
                          </Flex>
                        )}
                        {!isEmpty(opmessage_usr) && (
                          <Flex align="center" gap={'10px'}>
                            <Typography.Text strong>{t('Send message to users')}:</Typography.Text>
                            <Typography.Text>
                              {getLabelFromValue(USER_OPTIONS, opmessage_usr)}
                            </Typography.Text>
                          </Flex>
                        )}
                        <Typography.Text>
                          {t('Media types')}:{' '}
                          {getLabelFromValue(
                            [{ label: t('All media'), value: '0' }, ...(MEDIA_TYPE_OPTIONS || [])],
                            mediatypeid
                          )}
                        </Typography.Text>
                      </Flex>
                    );
                  case 2:
                    return <Typography.Text strong>{t('Add host')}</Typography.Text>;
                  case 3:
                    return <Typography.Text strong>{t('Remove host')}</Typography.Text>;
                  case 4:
                    return (
                      <Flex align="center" gap={'10px'}>
                        <Typography.Text strong>{t('Add to host groups')}:</Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(HOST_GROUP_OPTIONS, opgroup)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 5:
                    return (
                      <Flex align="center" gap={'10px'}>
                        <Typography.Text strong>{t('Remove from host groups')}:</Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(HOST_GROUP_OPTIONS, opgroup)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 6:
                    return (
                      <Flex align="center" gap={'10px'}>
                        <Typography.Text strong>{t('Linked to templates')}:</Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(TEMPLATE_OPTIONS, optemplate)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 7:
                    return (
                      <Flex align="center" gap={'10px'}>
                        <Typography.Text strong>{t('Unlink from templates')}:</Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(TEMPLATE_OPTIONS, optemplate)}
                        </Typography.Text>
                      </Flex>
                    );
                  case 8:
                    return <Typography.Text strong>{t('Enable host')}</Typography.Text>;
                  case 9:
                    return <Typography.Text strong>{t('Disable host')}</Typography.Text>;
                  case 10:
                    return (
                      <Flex align="center" gap={'10px'}>
                        <Typography.Text strong>{t('Set host inventory mode')}:</Typography.Text>
                        <Typography.Text>
                          {getLabelFromValue(INVENTORY_MODE_OPTIONS, opinventory)}
                        </Typography.Text>
                      </Flex>
                    );
                  default:
                    return <></>;
                }
              })}
            </>
          );
        }
      },
      {
        title: t('Status', { ns: 'configuration' }),
        dataIndex: 'status',
        render: (status) => {
          switch (status) {
            case '0':
              return (
                <span style={{ color: 'green' }}>{t('Enabled', { ns: 'configuration' })}</span>
              );
            case '1':
              return <span style={{ color: 'red' }}>{t('Disabled', { ns: 'configuration' })}</span>;
          }
        }
      }
    ],
    [defaultFilters]
  );
};
