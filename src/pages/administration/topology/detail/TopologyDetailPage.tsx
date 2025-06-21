import { DesktopOutlined, LaptopOutlined } from '@ant-design/icons';
import { RiAdminFill, RiCpuLine, RiDeviceLine, RiFireLine, RiRouterLine, RiWebcamLine } from '@remixicon/react';
import { Col, Descriptions, Flex, Row, Table, Tabs, Tooltip, Typography } from 'antd';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import DetailWrapper from 'components/molecules/detail-wrapper.tsx/DetailWrapper';
import { get } from 'lodash';
import CardWrapper from 'pages/monitoring/vulners/dashboard/_components/CardWrapper';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Tree from 'react-d3-tree';
import { useTranslation } from 'react-i18next';
import { NavLink, useParams } from 'react-router-dom';
import styled, { useTheme } from 'styled-components';
import { renderItemWithLoading } from 'utils/helper-return-tsx';
import useHostTopology from '../hooks/useHostTopology';
import { useQuery } from 'react-query';
import ApiService from 'api/ApiService';
import {
  RiServerLine,
  RiPrinterLine,
  RiBaseStationLine,
  RiHardDriveLine,
  RiWifiLine,
  RiCameraLine
} from '@remixicon/react';

interface PortInterface {
  port: number;
  protocol: string;
  service: string;
  state: string;
}

interface Host {
  ip: string;
  type: string;
  host_status?: {
    state?: string;
    open_ports?: number;
    filtered_ports?: number;
    closed_ports?: number;
  };
  child_hosts?: Host[];
  ports?: PortInterface[];
}

const transformToD3Tree = (host: Host): any => {
  const type = host?.type || 'Unknown';
  const children = host?.child_hosts?.filter(Boolean).map(transformToD3Tree);

  return {
    name: host?.ip,
    attributes: {
      ip: host?.ip,
      type: type,
      state: host?.host_status?.state,
      closed_ports: host?.host_status?.closed_ports,
      filtered_ports: host?.host_status?.filtered_ports,
      open_ports: host?.host_status?.open_ports,
      ports: host?.ports
    },
    children: children?.length ? children : undefined
  };
};

const TreeWrapper = styled.div`
  .node__root > circle {
    fill: ${({ theme }) => theme.colors.nodeRoot};
  }
  .node__branch > circle {
    fill: ${({ theme }) => theme.colors.nodeBranch};
  }
  .node__leaf > circle {
    fill: ${({ theme }) => theme.colors.nodeLeaf};
  }
  .link__to-leaf {
    stroke: ${({ theme }) => theme.colors.linkToLeaf};
    stroke-width: 0.5px;
  }
  .link__to-branch {
    stroke: ${({ theme }) => theme.colors.linkToBranch};
    stroke-width: 2px;
  }
`;

const TopologyDetailPage: React.FC = () => {
  const { id } = useParams();
  const { t } = useTranslation();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['topology-one', id],
    queryFn: () =>
      ApiService.AnyRequest('nmap.view_host_topology', {
        id: id
      }),
    select: (response) => {
      return response;
    }
  });

  const theme = useTheme();

  const treeContainer = useRef<HTMLDivElement>(null);
  const treeRef = useRef<any>(null);

  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [translate, setTranslate] = useState({ x: 0, y: 0 });

  const treeData = useMemo(() => {
    if (!data?.parent_host || data.parent_host.length === 0) return null;
    return transformToD3Tree(data.parent_host[0]);
  }, [data]);

  const flattenedHosts = useMemo(() => {
    const flattenTreeData = (node: any): any[] => {
      if (!node) return [];

      const current = {
        name: node.name,
        ...node.attributes
      };

      const children = node.children?.flatMap(flattenTreeData) || [];

      return [current, ...children];
    };

    return treeData ? flattenTreeData(treeData) : [];
  }, [treeData]);

  // O'lchamni aniqlab, boshlang‘ich markazni sozlaymiz
  useEffect(() => {
    if (treeContainer.current) {
      const { width, height } = treeContainer.current.getBoundingClientRect();
      setDimensions({ width, height });
      setTranslate({ x: width / 2, y: height / 4 });
    }
  }, [treeContainer.current, data]);

  // Nodeni bosganda markazga olib kelish
  const handleNodeClick = (nodeData: any) => {
    const scale = treeRef.current?.state?.transform?.k || 1;

    const x = dimensions.width / 2 - nodeData.__rd3t.x * scale;
    const y = dimensions.height / 2 - nodeData.__rd3t.y * scale;

    setTranslate({ x, y });
  };

  const renderCustomNodeElement = ({ nodeDatum, toggleNode }: any) => {
    const DATA = [
      {
        parameter: t('IP', { ns: 'monitoring' }),
        value: <Typography.Text>{get(nodeDatum, 'attributes.ip')}</Typography.Text>
      },
      {
        parameter: t('State', { ns: 'monitoring' }),
        value: <Typography.Text>{get(nodeDatum, 'attributes.state')}</Typography.Text>
      },
      {
        parameter: t('Closed ports', { ns: 'monitoring' }),
        value: <Typography.Text>{get(nodeDatum, 'attributes.closed_ports')}</Typography.Text>
      },
      {
        parameter: t('Filtered ports', { ns: 'monitoring' }),
        value: <Typography.Text>{get(nodeDatum, 'attributes.filtered_ports')}</Typography.Text>
      },
      {
        parameter: t('Open ports', { ns: 'monitoring' }),
        value: <Typography.Text>{get(nodeDatum, 'attributes.open_ports')}</Typography.Text>
      }
    ];

    const DATA_COLUMNS = [
      {
        title: t('Parameter', { ns: 'monitoring' }),
        dataIndex: 'parameter'
      },
      {
        title: t('Value', { ns: 'monitoring' }),
        dataIndex: 'value'
      }
    ];

    // Atributlarni tooltip uchun formatlash
    const tooltipContent = (
      <div>
        <Table
          rowKey={'parameter'}
          columns={DATA_COLUMNS}
          dataSource={DATA}
          loading={isLoading}
          pagination={false}
          showHeader={false}
          title={() => t('Host status')}
        />
      </div>
    );

    const IconWrapper = styled.div<{ isParent: boolean }>`
      svg {
        color: ${({ theme, isParent }) =>
          isParent ? theme.colors.nodeRoot : theme.colors.nodeBranch};
      }
    `;

    interface StyledIconProps extends React.ComponentProps<'svg'> {
      icon: React.ElementType;
      isParent: boolean;
      size?: number;
      onClick?: () => void;
    }

    const StyledIcon = styled(({ icon: Icon, isParent, ...rest }: StyledIconProps) => (
      <Icon {...rest} />
    ))<StyledIconProps>`
      color: ${({ theme, isParent }) =>
        isParent ? theme.colors.nodeRoot : theme.colors.nodeBranch};
    `;

    const getIconAndNameByType = (type: string) => {
      switch (type?.toLowerCase()) {
        case 'broadband router':
          return { icon: RiRouterLine, name: t('Broadband Router') };
        case 'firewall':
          return { icon: RiFireLine, name: t('Firewall') };
        case 'general purpose':
          return { icon: RiServerLine, name: t('General Purpose') };
        case 'printer':
          return { icon: RiPrinterLine, name: t('Printer') };
        case 'router':
          return { icon: RiRouterLine, name: t('Router') };
        case 'specialized':
          return { icon: RiCpuLine, name: t('Specialized') };
        case 'wap':
          return { icon: RiWifiLine, name: t('WAP') };
        case 'webcam':
          return { icon: RiWebcamLine, name: t('Webcam') };
        default:
          return { icon: RiDeviceLine, name: t('Unknown') };
      }
    };

    // Foydalanish:
    const {icon: IconComponent, name: displayName} = getIconAndNameByType(nodeDatum.attributes.type);

    return (
      <g>
        <foreignObject x={-55} y={-20} width={110} height={150}>
          <Tooltip title={tooltipContent} placement="top" color="transparent">
            <Flex vertical align="center" justify="center" gap={'10px'}>
              <Typography.Title level={5}>{displayName}</Typography.Title>
              <StyledIcon
                icon={IconComponent}
                size={35}
                isParent={!!nodeDatum.children}
                onClick={() => toggleNode()}
              />
              <Typography.Title level={5}>{get(nodeDatum, 'attributes.ip')}</Typography.Title>
            </Flex>
          </Tooltip>
        </foreignObject>
      </g>
    );
  };

  interface PropsInterface {
    item: {
      ip: string;
      state: string;
      closed_ports: string;
      filtered_ports: string;
      open_ports: string;
      ports: PortInterface[];
    };
  }

  const HostDetails = ({ item }: PropsInterface) => {
    const portColumns = [
      {
        title: 'Port',
        dataIndex: 'port',
        key: 'port'
      },
      {
        title: 'Protocol',
        dataIndex: 'protocol',
        key: 'protocol'
      },
      {
        title: 'Service',
        dataIndex: 'service',
        key: 'service'
      },
      {
        title: 'State',
        dataIndex: 'state',
        key: 'state'
      }
    ];

    return (
      <Tabs
        defaultActiveKey="host"
        items={[
          {
            key: 'host',
            label: t('Host details'),
            children: (
              <Descriptions column={1} bordered size="middle" style={{ marginTop: '10px' }}>
                <Descriptions.Item label={t('IP')}>{item.ip}</Descriptions.Item>
                <Descriptions.Item label={t('State')}>{item.state}</Descriptions.Item>
                <Descriptions.Item label={t('Closed ports')}>{item.closed_ports}</Descriptions.Item>
                <Descriptions.Item label={t('Filtered ports')}>
                  {item.filtered_ports}
                </Descriptions.Item>
                <Descriptions.Item label={t('Open ports')}>{item.open_ports}</Descriptions.Item>
              </Descriptions>
            )
          },
          {
            key: 'ports',
            label: t('Ports / Hosts'),
            children: (
              <>
                <Table
                  style={{ marginTop: '10px' }}
                  dataSource={item.ports}
                  columns={portColumns}
                  pagination={false}
                  rowKey={(record) => `${record.port}-${record.protocol}`}
                  size="small"
                />
              </>
            )
          }
        ]}
      />
    );
  };

  const BREADCRUMB_ITEMS = useMemo(
    () => [
      {
        title: (
          <>
            <RiAdminFill />
            <span>{renderItemWithLoading(t('Administration', { ns: 'common' }), isLoading)}</span>
          </>
        )
      },
      {
        title: renderItemWithLoading(
          <NavLink to={'/administration/topology'}>{t('Topology', { ns: 'common' })}</NavLink>,
          isLoading
        )
      },
      {
        title: renderItemWithLoading(<>{id}</>, isLoading)
      }
    ],
    [data, isLoading]
  );

  return (
    <>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Topology overview')}</CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24}>
          <DetailWrapper isError={isError} isLoading={isLoading}>
            <>
              <Row gutter={[20, 20]}>
                <Col span={24}>
                  <CardWrapper
                    title={t('Host overview', { ns: 'monitoring' })}
                    description={t('Host information and connection summary', { ns: 'monitoring' })}
                    loading={isLoading}>
                    <Tabs
                      tabPosition="left"
                      defaultActiveKey="1"
                      style={{ height: '600px' }}
                      items={flattenedHosts.map((item, index) => ({
                        label: item.name || `Host ${index + 1}`,
                        key: item.ip || `host-${index}`,
                        children: <HostDetails item={item} />
                      }))}
                    />
                  </CardWrapper>
                </Col>
                <Col span={24}>
                  <CardWrapper
                    title={t('Host topology', { ns: 'monitoring' })}
                    description={t('Network nodes and their relationships', { ns: 'monitoring' })}
                    loading={isLoading}>
                    <div style={{ height: '600px' }}>
                      <TreeWrapper ref={treeContainer} style={{ width: '100%', height: '100%' }}>
                        {treeData && (
                          <Tree
                            ref={treeRef}
                            data={treeData}
                            zoom={1}
                            orientation="vertical"
                            translate={translate}
                            collapsible
                            pathFunc="diagonal"
                            zoomable
                            onNodeClick={handleNodeClick}
                            enableLegacyTransitions={true}
                            initialDepth={2}
                            depthFactor={200}
                            transitionDuration={1000}
                            rootNodeClassName="node__root"
                            branchNodeClassName="node__branch"
                            leafNodeClassName="node__leaf"
                            pathClassFunc={({ source, target }) =>
                              target.children ? 'link__to-branch' : 'link__to-leaf'
                            }
                            renderCustomNodeElement={renderCustomNodeElement}
                          />
                        )}
                      </TreeWrapper>
                    </div>
                  </CardWrapper>
                </Col>
              </Row>
            </>
          </DetailWrapper>
        </Col>
      </Row>
    </>
  );
};

export default TopologyDetailPage;
