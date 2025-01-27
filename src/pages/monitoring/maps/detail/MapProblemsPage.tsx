import { RiDashboard3Fill } from '@remixicon/react';
import type { MenuProps } from 'antd';
import { Col, Dropdown, Flex, Row, Spin, Typography } from 'antd';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import useOptions from 'hooks/api/useOptions';
import { get } from 'lodash';
import { ScriptComponent } from 'pages/monitoring/hosts/useHostsColumns';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import ReactFlow, { Handle, Position, ReactFlowProvider } from 'reactflow';
import 'reactflow/dist/style.css';
import styled from 'styled-components';
import { renderItemWithLoading } from 'utils/helper-return-tsx';
import { useMapProblems } from './hooks/useMapProblems';

const StyledPage = styled.div``;

const ImageNode = ({ data }) => {
  const { t } = useTranslation();

  let labelStyle = {};

  // Joylashuvni aniqlash
  switch (data.label_location) {
    case '0': // Bottom
      labelStyle = {
        position: 'absolute',
        top: 'calc(100% + 7px)',
        left: '50%',
        transform: 'translateX(-50%)',
        justifyContent: 'center'
      };
      break;
    case '1': // Left
      labelStyle = {
        position: 'absolute',
        right: 'calc(100% + 8px)',
        top: '50%',
        transform: 'translateY(-50%)',
        justifyContent: 'end'
      };
      break;
    case '2': // Right
      labelStyle = {
        position: 'absolute',
        left: 'calc(100% + 8px)',
        top: '50%',
        transform: 'translateY(-50%)',
        justifyContent: 'start'
      };
      break;
    case '3': // Top
      labelStyle = {
        position: 'absolute',
        bottom: 'calc(100% + 7px)',
        left: '50%',
        transform: 'translateX(-50%)',
        justifyContent: 'center'
      };
      break;
    default:
      labelStyle = {
        position: 'absolute',
        top: 'calc(100% + 7px)',
        left: '50%',
        transform: 'translateX(-50%)',
        justifyContent: 'center'
      };
      break;
  }

  const item = { hostid: get(data, 'elements[0].hostid') };

  console.log(data);

  const items: MenuProps['items'] = [
    {
      key: '1',
      label: t('HOST'),
      children: [
        {
          label: (
            <NavLink to={`/inventory/hosts/${get(item, 'hostid')}`}>
              {t('Inventory', { ns: 'monitoring' })}
            </NavLink>
          ),
          key: '1-1'
        },
        {
          label: (
            <NavLink
              to={{
                pathname: '/monitoring/latest-data',
                search: `?hostids=${JSON.stringify([item.hostid])}`
              }}>
              {t('Latest Data', { ns: 'monitoring' })}
            </NavLink>
          ),
          key: '1-2'
        },
        {
          label: (
            <NavLink
              to={{
                pathname: '/monitoring/problems',
                search: `?hostids=${JSON.stringify([item.hostid])}`
              }}>
              {t('Problems', { ns: 'monitoring' })}
            </NavLink>
          ),
          key: '1-3'
        },
        {
          label: (
            <NavLink
              to={{
                pathname: `/monitoring/hosts/graphs/${item.hostid}`
              }}>
              {t('Graphs', { ns: 'monitoring' })}
            </NavLink>
          ),
          key: '1-4'
        },
        {
          label: (
            <NavLink
              to={{
                pathname: `/monitoring/hosts/dashboards/${item.hostid}`
              }}>
              {t('Dashboards', { ns: 'monitoring' })}
            </NavLink>
          ),
          key: '1-5'
        },
        {
          label: (
            <NavLink
              to={{
                pathname: `/monitoring/hosts/web-scenarios`,
                search: `?hostids=${JSON.stringify([item.hostid])}`
              }}>
              {t('Web', { ns: 'monitoring' })}
            </NavLink>
          ),
          key: '1-6'
        },
        {
          label: (
            <NavLink to={`update/${item.hostid}`}>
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
      label: t('SCRIPTS'),
      children: [
        {
          label: (
            <ScriptComponent
              hostid={get(item, 'hostid')}
              name={t('Detect operating system', { ns: 'monitoring' })}
            />
          ),
          key: '2-0'
        },
        {
          label: (
            <ScriptComponent hostid={get(item, 'hostid')} name={t('Ping', { ns: 'monitoring' })} />
          ),
          key: '2-1'
        },
        {
          label: (
            <ScriptComponent
              hostid={get(item, 'hostid')}
              name={t('Traceroute', { ns: 'monitoring' })}
            />
          ),
          key: '2-2'
        }
      ]
    }
  ];

  return (
    <>
      <Dropdown menu={{ items }} trigger={['click']}>
        <div
          style={{
            textAlign: 'center',
            position: 'relative'
          }}>
          {data.image && (
            <img src={data.image} alt="Node" style={{ display: 'block', margin: '0 auto' }} />
          )}
          <Typography.Text
            style={{
              ...labelStyle,
              display: 'flex',
              alignItems: 'center',
              margin: 0,
              padding: 0,
              zIndex: 1000000000,
              minWidth: '90px',
              width: '100%'
            }}>
            {data.label}
          </Typography.Text>
          <Handle
            type="source"
            style={{
              top: '50%',
              transform: 'translateY(-50%)'
            }}
          />
          <Handle
            type="target"
            style={{
              top: '50%',
              transform: 'translateY(-50%)'
            }}
          />
        </div>
      </Dropdown>
    </>
  );
};

const ShapeNode = ({ data }) => {
  const {
    type, // 0 for rectangle, 1 for ellipse
    x = 0,
    y = 0,
    width = 200,
    height = 200,
    text = '',
    font = 9,
    font_size = 11,
    font_color = '#000000',
    text_halign = 0, // 0 - center, 1 - left, 2 - right
    text_valign = 0, // 0 - middle, 1 - top, 2 - bottom
    border_type = 0, // 0 - none, 1 - solid, 2 - dotted, 3 - dashed
    border_width = 0,
    border_color = '#000000',
    background_color = 'transparent',
    zindex = 0
  } = data;

  // Styles for the node
  const nodeStyles = {
    width: `${width}px`,
    height: `${height}px`,
    backgroundColor: background_color,
    borderWidth: `${border_width}px`,
    borderColor: border_color,
    borderStyle:
      border_type == 0
        ? 'none'
        : border_type == 1
          ? 'solid'
          : border_type == 2
            ? 'dotted'
            : 'dashed',
    zIndex: zindex,
    display: 'flex',
    justifyContent: text_halign == 0 ? 'center' : text_halign == 1 ? 'flex-start' : 'flex-end',
    alignItems: text_valign == 0 ? 'center' : text_valign == 1 ? 'flex-start' : 'flex-end',
    fontSize: `${font_size}px`,
    color: font_color
  };

  // Render shape based on type
  const renderShape = () => {
    if (type == 0) {
      // Rectangle
      return <div style={nodeStyles}>{text}</div>;
    } else if (type == 1) {
      // Ellipse
      return <div style={{ ...nodeStyles, borderRadius: '50%' }}>{text}</div>;
    }
    return null;
  };

  return (
    <div style={{ position: 'relative' }}>
      {renderShape()}
      <Handle type="source" position={Position.Right} style={{ top: '50%' }} />
      <Handle type="target" position={Position.Left} style={{ top: '50%' }} />
    </div>
  );
};

export const nodeTypes = {
  imageNode: ImageNode,
  shapeNode: ShapeNode
};

const MapProblemsPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [severity, setSeverity] = useState('1');

  const { nodes, edges, mapIsLoading, isLoading, TOPOLOGY_WIDTH, TOPOLOGY_HEIGHT, MAP_DATA } =
    useMapProblems(id, severity);

  const { data: icons } = useOptions({
    method: 'image.get',
    params: {
      output: 'extend',
      select_image: true,
      sysmapid: id
    }
  });

  const changeSeverity = (value: string) => {
    setSeverity(value);
  };

  const BREADCRUMB_ITEMS = useMemo(
    () => [
      {
        title: (
          <>
            <RiDashboard3Fill />
            <span>{renderItemWithLoading(t('Monitoring', { ns: 'common' }), mapIsLoading)}</span>
          </>
        )
      },
      {
        title: renderItemWithLoading(
          <NavLink to={'/monitoring/maps'}>{t('Maps', { ns: 'common' })}</NavLink>,
          mapIsLoading
        )
      },
      {
        title: renderItemWithLoading(<>{get(MAP_DATA, 'name', '')}</>, mapIsLoading)
      }
    ],
    [MAP_DATA, mapIsLoading]
  );

  const getStyles = () => {
    const backgroundId = get(MAP_DATA, 'backgroundid');

    if (backgroundId == 0) {
      return {
        width: `${TOPOLOGY_WIDTH}px`,
        height: `${TOPOLOGY_HEIGHT}px`,
        background: '#ffffff',
        backgroundSize: 'unset',
        backgroundPosition: 'unset',
        backgroundRepeat: 'no-repeat'
      };
    }

    const backgroundImage = get(
      icons.find((icon) => get(icon, 'imageid') === backgroundId),
      'image'
    );

    return {
      width: `${TOPOLOGY_WIDTH}px`,
      height: `${TOPOLOGY_HEIGHT}px`,
      backgroundImage: `url('data:image/png;base64,${backgroundImage}')`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    };
  };

  const containerRef = useRef<HTMLDivElement>(null);
  const reactFlowWrapperRef = useRef<HTMLDivElement>(null);

  const handleWheel = (event: any) => {
    // Agar vertical scroll bo'lsa (y yo'nalishi)
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      window.scrollBy({
        top: event.deltaY, // Vertical scroll
        behavior: 'auto'
      });
    }
    // Agar horizontal scroll bo'lsa (x yo'nalishi)
    else if (containerRef.current) {
      containerRef.current.scrollBy({
        left: event.deltaX, // Horizontal scroll
        behavior: 'auto'
      });
    }

    // ReactFlow ni scroll qilishini to'xtatish
    event.preventDefault();
  };

  useEffect(() => {
    const reactFlowWrapper = reactFlowWrapperRef.current;
    if (reactFlowWrapper) {
      // Wheel hodisasi uchun event listener qo'shish
      reactFlowWrapper.addEventListener('wheel', handleWheel, { passive: false });

      // Komponent unmount bo'lganda event listener ni olib tashlash
      return () => {
        reactFlowWrapper.removeEventListener('wheel', handleWheel);
      };
    }
  }, []);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Network maps', { ns: 'monitoring' })}</CustomTitle>
            <Flex align="center" gap={'middle'}>
              <Flex align="center" gap={'middle'}>
                <Typography.Text
                  style={{
                    fontSize: '14px'
                  }}>
                  {t('Minimum severity')}:
                </Typography.Text>
                <Flex gap={'middle'} align="center">
                  <CustomSelect
                    size="middle"
                    style={{ width: '120px' }}
                    value={severity}
                    onChange={(value) => changeSeverity(value)}
                    options={[
                      { label: t('Not classified'), value: '0' }, // Not classified
                      { label: t('Information'), value: '1' }, // Information
                      { label: t('Warning'), value: '2' }, // Warning
                      { label: t('Average'), value: '3' }, // Average
                      { label: t('High'), value: '4' }, // High
                      { label: t('Disaster'), value: '5' } // Disaster
                    ]}
                  />
                </Flex>
              </Flex>
              <CustomButton
                size="middle"
                type="primary"
                onClick={() =>
                  navigate(`/monitoring/maps/constructor/${get(MAP_DATA, 'sysmapid')}`)
                }>
                {t('Edit map')}
              </CustomButton>
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>

        <Col span={24} style={{ marginTop: '20px' }}>
          <div
            style={{
              width: '100%',
              overflow: 'auto'
            }}
            ref={containerRef}>
            <ReactFlowProvider>
              <div
                style={{
                  width: `${TOPOLOGY_WIDTH}px`,
                  height: `${TOPOLOGY_HEIGHT}px`,
                  visibility: isLoading ? 'hidden' : 'visible',
                  opacity: isLoading ? '0' : '1'
                }}
                ref={reactFlowWrapperRef}>
                <ReactFlow
                  snapToGrid={false}
                  fitView={false}
                  nodes={nodes}
                  edges={edges}
                  nodeTypes={nodeTypes}
                  defaultViewport={{ x: 0, y: 0, zoom: 1 }}
                  nodesConnectable={false}
                  style={getStyles()}
                  panOnDrag={false}
                  panOnScroll={false}
                  zoomOnScroll={false}
                  zoomOnPinch={false}
                  zoomOnDoubleClick={false}
                  nodeExtent={[
                    [0, 0],
                    [TOPOLOGY_WIDTH, TOPOLOGY_HEIGHT]
                  ]}
                />
              </div>
            </ReactFlowProvider>
          </div>
          {isLoading && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '400px',
                position: 'absolute',
                width: '100%',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0
              }}>
              <Spin size="large" />
            </div>
          )}
        </Col>
      </Row>
    </StyledPage>
  );
};

export default MapProblemsPage;
