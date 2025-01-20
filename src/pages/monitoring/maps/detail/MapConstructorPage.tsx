import { RiDashboard3Fill } from '@remixicon/react';
import { Col, Flex, Row, Spin, Typography } from 'antd';
import ApiService from 'api/ApiService';
import { MapMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import useOptions from 'hooks/api/useOptions';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { NavLink, useParams } from 'react-router-dom';
import ReactFlow, { applyNodeChanges, Handle, Position, ReactFlowProvider } from 'reactflow';
import 'reactflow/dist/style.css';
import toast from 'services/notification/toast';
import styled from 'styled-components';
import { handleSuccessNotification } from 'utils/helper';
import { renderItemWithLoading } from 'utils/helper-return-tsx';
import ElementForm from './components/ElementForm';
import MassUpdateElementsForm from './components/MassUpdateElementsForm';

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
      <Handle type="source" position={Position.Right} style={{ top: '50%' }} />
      <Handle type="target" position={Position.Left} style={{ top: '50%' }} />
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

  const [selectedSelements, setSelectedSelements] = useState<object[] | null>(null);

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
    console.log(1);
    setNodes((nds) => applyNodeChanges(changes, nds));
  };

  const onEdgesChange = (changes: any) => {
    setEdges((eds) => applyNodeChanges(changes, eds));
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

  // const onNodeDragStop = (event: React.MouseEvent, node: Node) => {
  //   const { id, position, data } = node; // data o'zgaruvchisi orqali type yoki isShape xususiyatini olamiz

  //   if (data?.type === 'shapeNode') {
  //     // Shape uchun amallar
  //     setMapTopology((prev) => ({
  //       ...prev,
  //       shapes: prev.shapes.map((item) =>
  //         item.sysmap_shapeid === id ? { ...item, x: position.x, y: position.y } : item
  //       )
  //     }));
  //   } else if (data?.type === 'imageNode') {
  //     // Selement uchun amallar
  //     setMapTopology((prev) => ({
  //       ...prev,
  //       selements: prev.selements.map((item) =>
  //         item.selementid === id ? { ...item, x: position.x, y: position.y } : item
  //       )
  //     }));
  //   }
  // };

  // Platformni aniqlash
  const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;

  const onNodeClick = (event: React.MouseEvent, node: any) => {
    const isCtrlPressed = isMac ? event.metaKey : event.ctrlKey; // Mac uchun Cmd yoki Windows uchun Ctrl

    // Find the corresponding node in mapTopology.selements
    const currentNode = mapTopology.selements.find((item) => item.selementid === node.id);

    if (!currentNode) return; // Ensure the node exists

    if (isCtrlPressed) {
      // Handle multi-selection if Ctrl/Cmd is pressed
      setSelectedSelements((prevSelected) => {
        // Default prevSelected to an empty array if it's null or undefined
        const selectedArray = prevSelected || [];

        if (selectedArray.some((element) => element.selementid === currentNode.selementid)) {
          // If the node is already selected, remove it
          return selectedArray.filter((element) => element.selementid !== currentNode.selementid);
        } else {
          // Otherwise, add the node to the selected list
          return [...selectedArray, currentNode];
        }
      });
    } else {
      // If no modifier key is pressed, select only the current node
      setSelectedSelements([currentNode]);
    }
  };

  const removeElement = () => {
    if (!selectedSelements?.length) return;

    setMapTopology((prev) => ({
      ...prev,
      selements: prev.selements.filter(
        (item) => !selectedSelements.some((selected) => selected.selementid === item.selementid)
      )
    }));

    // Tanlangan elementlarni tozalash
    setSelectedSelements(null);
  };

  const removeLink = () => {
    if (!selectedSelements || selectedSelements.length !== 2) {
      toast.setDuration(4).setMessage(t('Please select two elements')).setDesc('').error();
    } else {
      const [element1, element2] = selectedSelements;

      setMapTopology((prev) => {
        const updatedTopology = {
          ...prev,
          links: prev.links?.filter(
            (link) =>
              !(
                (link.selementid1 === element1.selementid &&
                  link.selementid2 === element2.selementid) ||
                (link.selementid1 === element2.selementid &&
                  link.selementid2 === element1.selementid)
              )
          )
        };

        return updatedTopology;
      });
    }
  };

  const onMove = (event: MouseEvent) => {
    const { offsetX, offsetY } = event;
    const withinBounds =
      offsetX >= 0 && offsetY >= 0 && offsetX <= TOPOLOGY_WIDTH && offsetY <= TOPOLOGY_HEIGHT;

    if (!withinBounds) {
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

  const addLink = () => {
    if (selectedSelements && selectedSelements.length === 2) {
      // Tanlangan elementlar mavjud va 2 ta bo'lsa
      const newLink = {
        linkid: `link-${Math.floor(Math.random() * 1000000)}`, // Har bir link uchun random unikal ID
        selementid1: selectedSelements[0].selementid, // 1-chi elementning ID sini oling
        selementid2: selectedSelements[1].selementid, // 2-chi elementning ID sini oling
        color: '00CC00',
        drawtype: '0',
        label: '',
        linktriggers: []
      };

      // Hozirgi mapTopology va linklarni qo'shish
      const existingLinks = get(mapTopology, 'links', []);
      const newMapTopology = {
        ...mapTopology,
        links: [...existingLinks, newLink]
      };

      setMapTopology(newMapTopology);
    } else {
      // Agar 2 ta element tanlanmagan bo'lsa
      toast
        .setDuration(4)
        .setMessage(t('Two map elements should be selected !'))
        .setDesc('')
        .error();
    }
  };

  const handleGridSize = (value: string) => {
    setMapTopology((prev) => ({
      ...prev,
      grid_size: value
    }));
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

            // Check if the current element is in the selectedSelements array
            const isSelected = selectedSelements?.some(
              (selected) => selected.selementid === element.selementid
            );

            return {
              id: `${element.selementid}`,
              type: 'imageNode',
              data: {
                label: `${element.label}`,
                image: iconSrc,
                label_location: element.label_location
              },
              position: { x: Number(element.x), y: Number(element.y) },
              style: isSelected
                ? { padding: '2px', border: '2px dashed #095FFC' } // Border for selected nodes
                : { padding: '2px', border: '2px dashed transparent' } // Border for non-selected nodes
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

        const mapShapesToNodes = get(mapTopology, 'shapes', []).map((shape) => ({
          id: shape.sysmap_shapeid, // Yagona identifikator
          type: 'shapeNode', // `ShapeNode` dan foydalanamiz
          position: { x: Number(shape.x), y: Number(shape.y) }, // `x` va `y` koordinatalari
          data: {
            type: shape.type, // 0 - rectangle, 1 - ellipse
            width: shape.width,
            height: shape.height,
            ...shape
            // text: shape.text,
            // font_size: shape.font_size,
            // font_color: shape.font_color,
            // border_type: shape.border_type,
            // border_width: shape.border_width,
            // border_color: shape.border_color,
            // background_color: shape.background_color,
            // text_halign: shape.text_halign,
            // text_valign: shape.text_valign,
            // zindex: shape.zindex
          }
        }));

        setNodes([...filteredNodes]); // Shakllarni node'ga qo'shish
        setEdges(edges);
      } catch (error) {
        console.error('Error loading images:', error);
      }
    };

    loadImages();
  }, [mapTopology, icons, selectedSelements]);

  const BREADCRUMB_ITEMS = useMemo(
    () => [
      {
        title: (
          <>
            <RiDashboard3Fill />
            <span>
              {renderItemWithLoading(t('Monitoring', { ns: 'common' }), mapState.isLoading)}
            </span>
          </>
        )
      },
      {
        title: renderItemWithLoading(
          <NavLink to={'/monitoring/maps'}>{t('Maps', { ns: 'common' })}</NavLink>,
          mapState.isLoading
        )
      },
      {
        title: renderItemWithLoading(<>{get(MAP_DATA, 'name', '')}</>, mapState.isLoading)
      }
    ],
    [MAP_DATA, mapState.isLoading]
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
          <CustomTitle>{t('Network maps')}</CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>

        <Col span={24} style={{ marginTop: '20px' }}>
          <Flex align="center" gap={'25px'}>
            <Flex align="center" gap={'middle'}>
              <Typography.Text
                style={{
                  fontSize: '14px'
                }}>
                {t('Map element')}:
              </Typography.Text>
              <Flex gap={'middle'} align="center">
                <CustomButton onClick={addNode}>{t('Add')}</CustomButton>
                <div>/</div>
                <CustomButton onClick={removeElement}>{t('Remove')}</CustomButton>
              </Flex>
            </Flex>
            <Flex align="center" gap={'middle'}>
              <Typography.Text
                style={{
                  fontSize: '14px'
                }}>
                {t('Link')}:
              </Typography.Text>
              <Flex gap={'middle'} align="center">
                <CustomButton onClick={addLink}>{t('Add')}</CustomButton>
                <div>/</div>
                <CustomModalConfirm
                  quicklyClose={true}
                  trigger={<CustomButton>{t('Remove', { ns: 'common' })}</CustomButton>}
                  onOk={() => removeLink()}
                  content={String(t('Delete links between selected elements ?', { ns: 'common' }))}
                />
              </Flex>
            </Flex>
            <Flex align="center" gap={'middle'}>
              <Typography.Text style={{ fontSize: '14px' }}>{t('Grid')}:</Typography.Text>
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
            <Flex align="center" gap={'middle'} justify="end">
              <CustomButton type="primary" onClick={saveChanges}>
                {t('Update')}
              </CustomButton>
            </Flex>
          </Flex>
        </Col>

        <Col span={24} style={{ marginTop: '20px' }}>
          <div
            ref={containerRef}
            style={{
              width: '100%',
              overflow: 'auto'
            }}>
            <ReactFlowProvider>
              <div
                ref={reactFlowWrapperRef}
                style={{
                  width: `${TOPOLOGY_WIDTH}px`,
                  height: `${TOPOLOGY_HEIGHT}px`,
                  visibility:
                    updateMapTopologyMutation.isLoading ||
                    mapState.isLoading ||
                    mapState.isRefetching
                      ? 'hidden'
                      : 'visible',
                  opacity:
                    updateMapTopologyMutation.isLoading ||
                    mapState.isLoading ||
                    mapState.isRefetching
                      ? '0'
                      : '1'
                }}>
                <ReactFlow
                  snapToGrid={true}
                  snapGrid={[1, 1]}
                  fitView={false}
                  nodes={nodes}
                  edges={edges}
                  nodeTypes={nodeTypes}
                  defaultViewport={{ x: 0, y: 0, zoom: 1 }}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChange}
                  onNodeClick={onNodeClick}
                  nodesConnectable={false}
                  onNodeDragStop={onNodeDragStop}
                  onMove={onMove}
                  style={getStyles()}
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
              </div>
            </ReactFlowProvider>
          </div>
          {updateMapTopologyMutation.isLoading ||
            mapState.isLoading ||
            (mapState.isRefetching && (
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
            ))}
        </Col>
      </Row>

      <ElementForm
        selectedSelement={
          selectedSelements && selectedSelements.length === 1 ? selectedSelements[0] : null
        }
        setSelectedSelement={setSelectedSelements}
        removeElement={removeElement}
        mapTopology={mapTopology}
        setMapTopology={setMapTopology}
      />

      <MassUpdateElementsForm
        selectedSelements={
          selectedSelements && selectedSelements.length > 1 ? selectedSelements : null
        }
        setSelectedSelement={setSelectedSelements}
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
