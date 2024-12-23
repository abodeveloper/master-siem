import { Col, Flex, Row, Typography } from 'antd';
import ApiService from 'api/ApiService';
import { MapMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import useOptions from 'hooks/api/useOptions';
import { get, isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { useParams } from 'react-router-dom';
import ReactFlow, { applyNodeChanges, Handle } from 'reactflow';
import 'reactflow/dist/style.css';
import styled from 'styled-components';
import { handleSuccessNotification } from 'utils/helper';
import ElementForm from './components/ElementForm';

const StyledPage = styled.div``;

const ImageNode = ({ data }) => {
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

  return (
    <div style={{ textAlign: 'center', position: 'relative' }}>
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
      <Handle type="source" position="right" style={{ top: '50%' }} />
      <Handle type="target" position="left" style={{ top: '50%' }} />
    </div>
  );
};

export const nodeTypes = {
  imageNode: ImageNode,
  shapeNode: ShapeNode
};

const MapConstructorPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();

  const [mapTopology, setMapTopology] = useState({ selements: [] });

  const [selectedSelement, setSelectedSelement] = useState<object | null>(null);

  const mapState = useQuery(
    ['map-data', id],
    () =>
      ApiService.AnyRequest(MapMethods.mapGet, {
        sysmapids: id,
        expandUrls: 'extend',
        selectIconMap: 'extend',
        selectLinks: 'extend',
        selectSelements: 'extend',
        selectUrls: 'extend',
        selectUserGroups: 'extend',
        selectUsers: 'extend',
        selectShapes: 'extend',
        selectLines: 'extend'
      }),
    {
      select: (response) => (!isEmpty(response) ? response[0] : {}),
      enabled: !!id
    }
  );

  const { data: icons } = useOptions({
    method: 'image.get',
    params: {
      output: 'extend',
      select_image: true,
      sysmapid: id
    }
  });

  const updateMapTopologyMutation = useMutation({
    mutationFn: (formData: FormData) =>
      ApiService.AnyRequest(MapMethods.mapUpdate, { ...formData }),
    onSuccess: () => {
      handleSuccessNotification(t('Map updated successfully !') as string);
      mapState.refetch();
    },
    onError: (error) => {
      console.log(error);
    }
  });

  const saveChanges = () => {
    const updateMapData: any = {
      sysmapid: get(MAP_DATA, 'sysmapid'),
      ...mapTopology
    };
    updateMapTopologyMutation.mutateAsync(updateMapData);
  };

  useEffect(() => {
    setMapTopology(get(mapState, 'data', {}));
  }, [JSON.stringify(mapState)]);

  const MAP_DATA = get(mapState, 'data', {});

  const GRID_SHOW = get(mapTopology, 'grid_show', '0');
  const GRID_SIZE = get(mapTopology, 'grid_size', '50');
  const TOPOLOGY_WIDTH = get(MAP_DATA, 'width', 0);
  const TOPOLOGY_HEIGHT = get(MAP_DATA, 'height', 0);

  const [nodes, setNodes] = useState<any>([]);
  const [edges, setEdges] = useState<any>([]);

  const onNodesChange = (changes: any) => {
    console.log('changes', changes);
    setNodes((nds) => applyNodeChanges(changes, nds));
  };

  const onNodeDragStop = (event: React.MouseEvent, node: Node) => {
    const { id, position } = node;

    // mapTopology dagi selements ni yangilash
    setMapTopology((prev) => {
      const updatedTopology = {
        ...prev,
        selements: prev.selements.map((item) => {
          return item.selementid == id ? { ...item, x: position.x, y: position.y } : item;
        })
      };

      return updatedTopology;
    });
  };

  const onNodeClick = (event: any, node: any) => {
    const currentNode = mapTopology.selements.find((item) => item.selementid == node.id);

    setSelectedSelement(currentNode);
  };

  const removeElement = () => {
    if (!selectedSelement) return;

    // Tanlangan node'ni o'chirish
    setMapTopology((prev) => {
      const updatedTopology = {
        ...prev,
        selements: prev.selements.filter((item) => item.selementid !== selectedSelement.selementid)
      };

      return updatedTopology;
    });

    setSelectedSelement(null); // Node tanlashni to'xtatish
  };

  useEffect(() => {
    console.log(nodes);
  }, [nodes]);

  const onMove = (event: any) => {
    const { offsetX, offsetY } = event;

    // Maydonning harakatlanishini cheklash
    if (offsetX < 0) {
      event.preventDefault();
    }
    if (offsetY < 0) {
      event.preventDefault();
    }
    if (offsetX > TOPOLOGY_WIDTH) {
      event.preventDefault();
    }
    if (offsetY > TOPOLOGY_HEIGHT) {
      event.preventDefault();
    }
  };

  const addNode = () => {
    const newNode = {
      selementid: `node-${Math.floor(Math.random() * 1000000)}`, // Har bir node uchun random unikal ID
      x: 0,
      y: 0,
      areatype: '0',
      elements: [],
      elementsubtype: '0',
      elementtype: '4',
      evaltype: '0',
      height: '200',
      iconid_disabled: '0',
      iconid_maintenance: '0',
      iconid_off: '151',
      iconid_on: '0',
      label: 'My element',
      label_location: '-1',
      permission: 2,
      sysmapid: '2',
      tags: [],
      urls: [],
      use_iconmap: '0',
      viewtype: '0',
      width: '200'
    };
    const existingElements = get(mapTopology, 'selements', []);
    const newMapTopology = {
      ...mapTopology,
      selements: [...existingElements, newNode]
    };
    setMapTopology(newMapTopology);
  };

  const handleGridSize = (value: string) => {
    setMapTopology((prevMapTopology: any) => {
      return {
        ...prevMapTopology,
        grid_size: value
      };
    });
  };

  const toggleGridShow = () => {
    setMapTopology((prevMapTopology: any) => {
      return {
        ...prevMapTopology,
        grid_show: prevMapTopology.grid_show == '1' ? '0' : '1'
      };
    });
  };

  useEffect(() => {
    if (isEmpty(mapTopology)) return;

    const loadImages = async () => {
      try {
        const nodes = await Promise.all(
          mapTopology?.selements?.map(async (element) => {
            const icon = icons?.find((i) => i.imageid === element.iconid_off);
            if (!icon) return null;

            const iconSrc = `data:image/png;base64,${icon.image}`;
            return {
              id: `${element.selementid}`,
              type: 'imageNode',
              data: {
                label: `${element.label}`,
                image: iconSrc,
                label_location: element.label_location
              },
              position: { x: Number(element.x), y: Number(element.y) },
              style:
                selectedSelement?.selementid == `${element.selementid}`
                  ? { padding: '2px', border: '2px dashed #095FFC' }
                  : { padding: '2px', border: '2px dashed transparent' } // Tanlangan node uchun border qo'shish
            };
          })
        );

        const filteredNodes = nodes.filter(Boolean); // Null bo'lganlarni chiqarib tashlaymiz.

        const getStrokeDasharray = (lineType: string) => {
          switch (lineType) {
            case '1': // Solid line
              return 'none'; // No dash array, solid line
            case '2': // Bold line
              return 'none'; // Short dot pattern
            case '3': // Dotted line
              return '1, 3'; // Short dot pattern
            case '4': // Dashed line
              return '6, 6'; // Longer dash pattern
            default: // None or invalid type
              return 'none'; // No visible line
          }
        };

        const edges = mapTopology.links
          ?.map((link) => ({
            id: `edge-${link.linkid}`,
            source: `${link.selementid1}`,
            target: `${link.selementid2}`,
            label: `${link.label}`,
            labelStyle: { fontSize: '10px' },
            labelBgStyle: {
              //fill: `#${link.color}`,
              fillOpacity: 1,
              stroke: `#${link.color}`,
              strokeWidth: link.drawtype === '2' ? 2 : 1,
              strokeDasharray: getStrokeDasharray(link.drawtype)
            },
            labelBgPadding: [8, 4],
            type: 'straight',
            style: {
              stroke: `#${link.color || '000000'}`,
              strokeWidth: link.drawtype === '2' ? 2 : 1,
              strokeDasharray: getStrokeDasharray(link.drawtype)
            }
          }))
          .filter((edge) => edge.source && edge.target);

        // Helper function to determine strokeDasharray based on line_type

        setNodes([...filteredNodes]); // Shakllarni node'ga qo'shish
        setEdges(edges);
      } catch (error) {
        console.error('Error loading images:', error);
      }
    };

    loadImages();
  }, [mapTopology, icons, selectedSelement]);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <CustomTitle>
            {t('Network maps')}: {get(MAP_DATA, 'name')}
          </CustomTitle>
        </Col>

        <Col span={24} style={{ marginTop: '20px' }}>
          <Row gutter={[20, 20]}>
            <Col span={4}>
              <Flex align="center" gap={'large'}>
                <Typography.Text
                  style={{
                    fontSize: '16px'
                  }}>
                  {t('Map element')}:
                </Typography.Text>
                <Flex gap={'middle'} align="center">
                  <CustomButton onClick={addNode}>{t('Add')}</CustomButton>
                  <div>/</div>
                  <CustomButton onClick={removeElement}>{t('Remove')}</CustomButton>
                </Flex>
              </Flex>
            </Col>
            <Col span={4}>
              <Flex align="center" gap={'large'}>
                <Typography.Text style={{ fontSize: '16px' }}>{t('Grid')}:</Typography.Text>
                <Flex gap={'middle'} align="center">
                  <CustomButton style={{ width: '60px' }} onClick={toggleGridShow}>
                    {get(mapTopology, 'grid_show') == '1' ? t('Hidden') : t('Shown')}
                  </CustomButton>
                  <CustomSelect
                    size="middle"
                    style={{ width: '90px' }}
                    value={GRID_SIZE}
                    onChange={(value) => handleGridSize(value)}
                    options={[
                      { label: '50x50', value: '50' },
                      { label: '75x75', value: '75' },
                      { label: '100x100', value: '100' }
                    ]}
                  />
                </Flex>
              </Flex>
            </Col>
            <Col span={4}>
              <Flex align="center" gap={'large'} justify="end">
                <CustomButton type="primary" onClick={saveChanges}>
                  {t('Update')}
                </CustomButton>
              </Flex>
            </Col>
          </Row>
        </Col>

        <Col span={24} style={{ marginTop: '20px' }}>
          <div
            style={{
              width: `${TOPOLOGY_WIDTH}px`,
              height: `${TOPOLOGY_HEIGHT}px`,
              position: 'relative'
            }}>
            {updateMapTopologyMutation.isLoading || mapState.isLoading || mapState.isRefetching ? (
              'LOADING'
            ) : (
              <>
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  nodeTypes={nodeTypes}
                  defaultViewport={{ x: 0, y: 0, zoom: 1 }}
                  onNodesChange={onNodesChange}
                  onNodeClick={onNodeClick}
                  onNodeDragStop={onNodeDragStop}
                  onMove={onMove}
                  style={{
                    width: `${TOPOLOGY_WIDTH}px`,
                    height: `${TOPOLOGY_HEIGHT}px`,
                    background: '#efefef'
                  }}
                  panOnDrag={false}
                  panOnScroll={false}
                  zoomOnScroll={false}
                  zoomOnPinch={false}
                  zoomOnDoubleClick={false}
                  nodeExtent={[
                    [0, 0],
                    [TOPOLOGY_WIDTH, TOPOLOGY_HEIGHT]
                  ]}>
                  {GRID_SHOW === '1' && (
                    <CustomBackground
                      gap={Number(GRID_SIZE)}
                      //color="red"
                      width={TOPOLOGY_WIDTH}
                      height={TOPOLOGY_HEIGHT}
                    />
                  )}
                </ReactFlow>
              </>
            )}
          </div>
        </Col>
      </Row>

      <ElementForm
        selectedSelement={selectedSelement}
        setSelectedSelement={setSelectedSelement}
        removeElement={removeElement}
        mapTopology={mapTopology}
        setMapTopology={setMapTopology}
      />
    </StyledPage>
  );
};

export default MapConstructorPage;

const CustomBackground = ({ gap = 100, color = '#c9c6c6', width = 0, height = 0 }) => {
  const linesX = Array.from({ length: Math.ceil(width / gap) }, (_, i) => i * gap);
  const linesY = Array.from({ length: Math.ceil(height / gap) }, (_, i) => i * gap);

  return (
    <svg width={width} height={height} style={{ position: 'absolute', top: 0, left: 0 }}>
      {linesY.map((y) => (
        <line key={`h-${y}`} x1="0" y1={y} x2={width} y2={y} stroke={color} strokeDasharray="5,5" />
      ))}
      {linesX.map((x) => (
        <line
          key={`v-${x}`}
          x1={x}
          y1="0"
          x2={x}
          y2={height}
          stroke={color}
          strokeDasharray="5,5"
        />
      ))}
      {linesX.map((x) => (
        <text
          key={`x-label-${x}`}
          x={x + 15}
          y={15}
          fill={color}
          fontSize="10"
          textAnchor="middle"
          dx={x === 0 ? 5 : 0}>
          {x === 0 ? 'X' : x}
        </text>
      ))}
      {linesY.map((y) => (
        <text key={`y-label-${y}`} x={5} y={y + 15} fill={color} fontSize="10" textAnchor="start">
          {y === 0 ? 'Y' : y}
        </text>
      ))}
    </svg>
  );
};
