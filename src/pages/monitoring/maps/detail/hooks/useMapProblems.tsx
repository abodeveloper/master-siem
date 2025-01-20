import { Flex, Popover, Tag, Tooltip } from 'antd';
import ApiService from 'api/ApiService';
import { MapMethods } from 'api/Methods';
import { request } from 'api/request';
import useOptions from 'hooks/api/useOptions';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get, isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useNavigate } from 'react-router-dom';

// Host uchun muammolarni olish uchun API so'rov
const httpPostHostProblems = (hostid: string, severity: string) =>
  request.post('problem.get', {
    output: ['severity'],
    hostids: hostid,
    severities:
      severity == '0'
        ? [0, 1, 2, 3, 4, 5]
        : severity == '1'
          ? [1, 2, 3, 4, 5]
          : severity == '2'
            ? [2, 3, 4, 5]
            : severity == '3'
              ? [3, 4, 5]
              : severity == '4'
                ? [4, 5]
                : severity == '5'
                  ? [5]
                  : []
  });

// SeverityTag komponenti
const ProblemTag = ({ element }: { element: Record<string, any> }) => {
  const { t } = useTranslation();

  const { severityName, severityColor } = useSeverityInfo({
    severity: get(element, 'severityCounts.highest_severity', '3')
  });

  return (
    <div>
      {!isEmpty(element.problems) ? (
        <Popover
          content={
            <Flex align="center" justify="center" gap={'0px'}>
              {get(element, 'severityCounts.not_classified') !== 0 && (
                <SeverityTag
                  severity={'0'}
                  hostid={get(element, 'elements[0].hostid')}
                  count={get(element, 'severityCounts.not_classified')}
                />
              )}
              {get(element, 'severityCounts.information') !== 0 && (
                <SeverityTag
                  severity={'1'}
                  count={get(element, 'severityCounts.information')}
                  hostid={get(element, 'elements[0].hostid')}
                />
              )}
              {get(element, 'severityCounts.warning') !== 0 && (
                <SeverityTag
                  severity={'2'}
                  count={get(element, 'severityCounts.warning')}
                  hostid={get(element, 'elements[0].hostid')}
                />
              )}
              {get(element, 'severityCounts.average') !== 0 && (
                <SeverityTag
                  severity={'3'}
                  count={get(element, 'severityCounts.average')}
                  hostid={get(element, 'elements[0].hostid')}
                />
              )}
              {get(element, 'severityCounts.high') !== 0 && (
                <SeverityTag
                  severity={'4'}
                  count={get(element, 'severityCounts.high')}
                  hostid={get(element, 'elements[0].hostid')}
                />
              )}
              {get(element, 'severityCounts.disaster') !== 0 && (
                <SeverityTag
                  severity={'5'}
                  count={get(element, 'severityCounts.disaster')}
                  hostid={get(element, 'elements[0].hostid')}
                />
              )}
            </Flex>
          }
          trigger={'click'}
          placement="right">
          <Tooltip title={`${t('Problems')}`} placement="bottom">
            <Tag color={severityColor}>
              {get(element, 'severityCounts.total')} {t('problems')}
            </Tag>
          </Tooltip>
        </Popover>
      ) : (
        <Tag color={'success'}>{t('OK')}</Tag>
      )}
    </div>
  );
};

// SeverityTag komponenti
const SeverityTag = ({
  severity,
  count,
  hostid
}: {
  severity: string;
  hostid: string;
  count: number;
}) => {
  const navigate = useNavigate();
  const { severityName, severityColor } = useSeverityInfo({ severity });

  return (
    <Tooltip title={`${severityName}`}>
      <Tag
        color={severityColor}
        style={{ cursor: 'pointer' }}
        onClick={() => {
          navigate(
            `/monitoring/problems?hostids=${JSON.stringify([hostid])}&severities=${JSON.stringify([severity])}`
          );
        }}>
        {count}
      </Tag>
    </Tooltip>
  );
};

// Asosiy useMapProblems hook
export const useMapProblems = (id: string, severity: string) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(true);
  const [nodes, setNodes] = useState<any>([]);
  const [edges, setEdges] = useState<any>([]);
  const [mapTopology, setMapTopology] = useState({ selements: [] });

  // Xarita ma'lumotlarini olish uchun useQuery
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
        selectShapes: 'extend',
        selectLines: 'extend'
      }),
    {
      select: (response) => (!isEmpty(response) ? response[0] : {}),
      enabled: !!id
    }
  );

  // Ikonkalarni olish uchun useOptions
  const { data: icons } = useOptions({
    method: 'image.get',
    params: {
      output: 'extend',
      select_image: true,
      sysmapid: id
    }
  });

  // Xarita ma'lumotlari yuklanganida hostlar uchun muammolarni olish
  useEffect(() => {
    setLoading(true);
    if (mapState.data && !isEmpty(mapState.data)) {
      const selements = get(mapState.data, 'selements', []);

      const updatedSelements = selements.map(async (element) => {
        if (element.elementtype === '0') {
          // Faqat hostlar uchun
          try {
            const hostid = get(element, 'elements[0].hostid');
            const problemsResponse = await httpPostHostProblems(hostid, severity);
            const problems = isEmpty(problemsResponse) ? [] : problemsResponse;

            // Severity hisoblash
            const severityCounts = {
              not_classified: 0,
              information: 0,
              warning: 0,
              average: 0,
              high: 0,
              disaster: 0,
              total: 0,
              highest_severity: 'none'
            };

            problems.forEach((problem) => {
              switch (problem.severity) {
                case '0':
                  severityCounts.not_classified += 1;
                  break;
                case '1':
                  severityCounts.information += 1;
                  break;
                case '2':
                  severityCounts.warning += 1;
                  break;
                case '3':
                  severityCounts.average += 1;
                  break;
                case '4':
                  severityCounts.high += 1;
                  break;
                case '5':
                  severityCounts.disaster += 1;
                  break;
                default:
                  break;
              }
              severityCounts.total += 1;
            });

            if (severityCounts.disaster > 0) {
              severityCounts.highest_severity = '5';
            } else if (severityCounts.high > 0) {
              severityCounts.highest_severity = '4';
            } else if (severityCounts.average > 0) {
              severityCounts.highest_severity = '3';
            } else if (severityCounts.warning > 0) {
              severityCounts.highest_severity = '2';
            } else if (severityCounts.information > 0) {
              severityCounts.highest_severity = '1';
            } else if (severityCounts.not_classified > 0) {
              severityCounts.highest_severity = '0';
            } else {
              severityCounts.highest_severity = 'none'; // Hech qanday muammo yo'q
            }

            // Elementga muammolar va severity hisobini qo'shish
            return {
              ...element,
              problems: problems,
              severityCounts: severityCounts
            };
          } catch (error) {
            return element; // Xatolik bo'lsa elementni o'zgartirmasdan qaytarish
          }
        }
        return element; // Host bo'lmagan elementlarni o'zgartirmasdan qaytarish
      });

      // Barcha async operatsiyalarni kutish
      Promise.all(updatedSelements).then((updatedElements) => {
        setMapTopology({
          ...mapState.data,
          selements: updatedElements
        });
      });
    } else {
      setMapTopology({ selements: [] }); // Ma'lumot bo'lmasa default holat
    }
  }, [JSON.stringify(mapState.data), severity]);

  // Ikonkalarni yuklash va node/edge'larni shakllantirish
  useEffect(() => {
    if (isEmpty(mapTopology)) return;

    const loadImages = async () => {
      setLoading(true);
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
                ...element,
                label: (
                  <Flex align="center" vertical gap={'middle'}>
                    <div>{element.label}</div>
                    {element.elementtype === '0' && <ProblemTag element={element} />}
                  </Flex>
                ),
                image: iconSrc,
                label_location: element.label_location
              },
              position: { x: Number(element.x), y: Number(element.y) },
              style: { padding: '2px' }
            };
          })
        );

        const filteredNodes = nodes.filter(Boolean); // Null bo'lganlarni olib tashlash

        // Chiziqlar uchun stilni aniqlash
        const getStrokeDasharray = (lineType: string) => {
          switch (lineType) {
            case '1': // To'liq chiziq
              return 'none';
            case '2': // Qalin chiziq
              return 'none';
            case '3': // Nuqtali chiziq
              return '1, 3';
            case '4': // Kesik chiziq
              return '6, 6';
            default:
              return 'none';
          }
        };

        // Edge'larni shakllantirish
        const edges = mapTopology.links
          ?.map((link) => ({
            id: `edge-${link.linkid}`,
            source: `${link.selementid1}`,
            target: `${link.selementid2}`,
            label: `${link.label}`,
            labelStyle: { fontSize: '10px' },
            labelBgStyle: {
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

        setNodes([...filteredNodes]);
        setEdges(edges);
      } catch (error) {
        console.error('Error loading images:', error);
      } finally {
        setLoading(false);
      }
    };

    loadImages();
  }, [mapTopology, icons]);

  // isLoading ni to'g'ri boshqarish
  const isLoading = mapState.isLoading || loading || !icons;

  return {
    mapIsLoading: mapState.isLoading,
    isLoading,
    nodes,
    edges,
    MAP_DATA: get(mapState, 'data', {}),
    GRID_SIZE: get(mapTopology, 'grid_size', '50'),
    TOPOLOGY_WIDTH: get(mapState.data, 'width', 0),
    TOPOLOGY_HEIGHT: get(mapState.data, 'height', 0)
  };
};
