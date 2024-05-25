import type { TableProps } from 'antd';
import { Button, Card, Col, Flex, Form, Row, Space, Tag } from 'antd';
import ApiService from 'api/ApiService';
import { HostMethods } from 'api/Methods';
import CustomDataTable from 'components/custom-data-table/CustomDataTable';
import CustomAutoComplete from 'components/form-elements/CustomAutoComplete';
import CustomCheckboxGroup from 'components/form-elements/CustomCheckboxGroup';
import CustomInput from 'components/form-elements/CustomInput';
import CustomRadioButtons from 'components/form-elements/CustomRadioButtons';
import CustomSelect from 'components/form-elements/CustomSelect';
import CustomTags from 'components/form-elements/CustomTags';
import { HostInterfaceAvailableEnum } from 'enums/host-interface-available.enum';
import { HostInterfaceTypeEnum } from 'enums/host-interface-type.enum';
import useHostGroups from 'hooks/api/useHostGroups';
import useSeverity from 'hooks/useSeverity';
import { get, isEmpty } from 'lodash';
import React, { useEffect } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { useQuery } from 'react-query';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { paramsStrToObj } from 'utils/helper';

type ColumnsType = TableProps['columns'];

const columns: ColumnsType = [
  {
    title: 'Name',
    dataIndex: 'host',
    // sorter: (a, b) => a.name.length - b.name.length,
    sorter: (a, b) => a.host.localeCompare(b.host),
    width: '10%'
  },
  {
    title: 'Interfaces',
    dataIndex: 'interfaces',
    render: (interfaces) => `${get(interfaces[0], 'ip', '')}: ${get(interfaces[0], 'port', '')}`
  },
  {
    title: 'Availability',
    dataIndex: 'interfaces',
    render: (interfaces) => {
      const type = get(interfaces[0], 'type', '');
      const available = get(interfaces[0], 'available', false);
      let color = '';
      let typeText = '';
      switch (type) {
        case HostInterfaceTypeEnum.Agent:
          typeText = 'Agent';
          break;
        case HostInterfaceTypeEnum.SNMP:
          typeText = 'SNMP';
          break;
        case HostInterfaceTypeEnum.JMX:
          typeText = 'JMX';
          break;
        case HostInterfaceTypeEnum.IPMI:
          typeText = 'IPMI';
          break;
      }
      switch (available) {
        case HostInterfaceAvailableEnum.available:
          color = 'green';
          break;
        case HostInterfaceAvailableEnum.unavailable:
          color = 'red';
          break;
        case HostInterfaceAvailableEnum.unknown:
          color = 'black';
          break;
      }
      return <Tag color={color}>{typeText}</Tag>;
    }
  },
  {
    title: 'Status',
    dataIndex: 'status',
    // filters: [
    //   { text: 'Enabled', value: '0' },
    //   { text: 'Disabled', value: '1' }
    // ],
    render: (status) => {
      switch (status) {
        case '0':
          return <span style={{ color: 'green' }}>Enabled</span>;
        case '1':
          return <span style={{ color: 'red' }}>Disabled</span>;
      }
    }
  },
  {
    title: 'Tags',
    dataIndex: 'inheritedTags',
    render: (inheritedTags) => (
      <>
        {inheritedTags.map((item: any, index: number) => (
          <Tag key={index} style={{ marginBottom: '5px' }}>
            {item.tag}: {item.value}
          </Tag>
        ))}
      </>
    )
  },
  {
    title: 'Latest data',
    dataIndex: 'items',
    render: (items, item) => (
      <Link
        to={{
          pathname: '/monitoring/latest-data',
          search: `?hostids=${item.hostid}`
        }}>
        Latest data {items?.length}
      </Link>
    ),
    sorter: (a, b) => a.items.length - b.items.length
  },
  {
    title: 'Dashboards',
    dataIndex: 'dashboards',
    render: (dashboards, item) => (
      <Link to={`${item.hostid}/dashboards`}>Dashboards {dashboards?.length}</Link>
    )
  },
  {
    title: 'Graphs',
    dataIndex: 'graphs',
    render: (graphs, item) => <Link to={`${item.hostid}/graphs`}>Graphs {graphs?.length}</Link>
  }
];

const HostsPage: React.FC = () => {
  const { search } = useLocation();

  const [searchParams, setSearchParams] = useSearchParams();

  const filterFields = {
    name: searchParams.get('name') || '',
    ip: searchParams.get('ip') || '',
    dns: searchParams.get('dns') || '',
    port: searchParams.get('port') || '',
    status: searchParams.get('status') ? JSON.parse(String(searchParams.get('status'))) : -1,
    severities: searchParams.get('severities')
      ? JSON.parse(String(searchParams.get('severities')))
      : [],
    groupids: searchParams.get('groupids') ? JSON.parse(String(searchParams.get('groupids'))) : [],
    tags: searchParams.get('tags') ? JSON.parse(String(searchParams.get('tags'))) : []
  };

  const defaultFilters = {
    output: 'extend',
    selectInterfaces: 'extend',
    selectTags: 'extend',
    selectInheritedTags: 'extend',
    selectItems: 'extend',
    selectGraphs: 'extend',
    selectDashboards: 'extend',
    selectProblems: 'extend',

    // filters

    ...(get(filterFields, 'severities') && {
      severities: isEmpty(get(filterFields, 'severities')) ? null : get(filterFields, 'severities')
    }),

    ...(get(filterFields, 'groupids') && {
      groupids: isEmpty(get(filterFields, 'groupids')) ? null : get(filterFields, 'groupids')
    }),

    ...(get(filterFields, 'tags') && {
      tags: isEmpty(get(filterFields, 'tags')) ? null : get(filterFields, 'tags')
    }),

    search: {
      ...(get(filterFields, 'name') && {
        name: get(filterFields, 'name')
      }),
      ...(get(filterFields, 'ip') && {
        ip: get(filterFields, 'ip')
      }),
      ...(get(filterFields, 'dns') && {
        dns: get(filterFields, 'dns')
      })
    },
    filter: {
      ...(get(filterFields, 'port') && {
        port: get(filterFields, 'port')
      }),
      ...(get(filterFields, 'status') &&
        get(filterFields, 'status') != -1 && {
          status: get(filterFields, 'status')
        })
    }
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['hosts', paramsStrToObj(search)],
    queryFn: () => ApiService.AnyRequest(HostMethods.hostGet, defaultFilters),
    select: (response) => {
      return {
        data: response
      };
    }
  }); 

  useEffect(() => {
    refetch();
  }, [search]);

  // filters

  const {
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    defaultValues: filterFields as Partial<FormData>
  });

  const onReset = () => {
    setSearchParams((params) => {
      params.forEach((value, key) => {
        params.set(key, '');
      });
      return params;
    });
    reset();
  };

  const onSubmit = async (values: FormData): Promise<void> => {
    for (const [key, value] of Object.entries(values)) {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          searchParams.set(key, JSON.stringify(value));
        } else {
          searchParams.set(key, value);
        }
      }
    }
    setSearchParams(searchParams);
  };

  const { hostGroupsOptions } = useHostGroups();

  const SEVERITY_OPTIONS = useSeverity();

  useEffect(() => {}, [JSON.stringify(watch)]);

  return (
    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
      <Card>
        <Form
          layout="vertical"
          className="login-form"
          name="login-form"
          size="small"
          onFinish={handleSubmit(onSubmit)}>
          <Row gutter={[20, 10]}>
            <Col span={8}>
              <Row gutter={[0, 0]}>
                <Col span={24}>
                  <CustomInput
                    label="Name"
                    name="name"
                    control={control}
                    errors={errors}
                    placeholder=""
                    type="text"
                    required={false}
                  />
                </Col>
                <Col span={24}>
                  <CustomAutoComplete
                    mode={'multiple'}
                    options={hostGroupsOptions}
                    label="Host groups"
                    name="groupids"
                    control={control}
                    errors={errors}
                    required={false}
                  />
                </Col>
                <Col span={24}>
                  <CustomInput
                    label="IP"
                    name="ip"
                    control={control}
                    errors={errors}
                    placeholder=""
                    type="text"
                    required={false}
                  />
                </Col>
                <Col span={24}>
                  <CustomInput
                    label="DNS"
                    name="dns"
                    control={control}
                    errors={errors}
                    placeholder=""
                    type="text"
                    required={false}
                  />
                </Col>
                <Col span={24}>
                  <CustomInput
                    label="Port"
                    name="port"
                    control={control}
                    errors={errors}
                    placeholder=""
                    type="text"
                    required={false}
                  />
                </Col>
                <Col span={24}>
                  <CustomCheckboxGroup
                    options={SEVERITY_OPTIONS}
                    label="Severity"
                    name="severities"
                    control={control}
                    errors={errors}
                    required={false}
                  />
                </Col>
              </Row>
            </Col>

            <Col span={8}>
              <Row gutter={[0, 0]}>
                <Col span={24}>
                  <CustomRadioButtons
                    options={[
                      {
                        label: 'Any',
                        value: -1
                      },
                      {
                        label: 'Enabled',
                        value: 0
                      },
                      {
                        label: 'Disabled',
                        value: 1
                      }
                    ]}
                    label="Status"
                    name="status"
                    control={control}
                    errors={errors}
                    required={false}
                  />
                </Col>
                <Col span={24}>
                  <CustomTags
                    label="Tags"
                    name="tags"
                    control={control}
                    errors={errors}
                    required={false}
                  />
                </Col>
              </Row>
            </Col>

            <Col span={8}>
              <Flex justify="end">
                <Button onClick={() => onReset()} size="large" htmlType="button">
                  Reset
                </Button>
                <Button
                  size="large"
                  type="primary"
                  style={{ marginLeft: '20px' }}
                  htmlType="submit"
                  disabled={isLoading || isRefetching}
                  loading={isRefetching}>
                  Apply
                </Button>
              </Flex>
            </Col>
          </Row>
        </Form>
      </Card>
      <CustomDataTable
        rowKey={'hostid'}
        columns={columns}
        data={get(data, 'data', [])}
        loading={isLoading || isRefetching}
      />
    </Space>
  );
};

export default HostsPage;
