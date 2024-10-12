import { WidgetTypeEnum } from 'enums/widget-type.enum';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import CardWrapper from './CardWrapper';
import Problems from './widgets/Problems';
import ProblemsBySeverity from './widgets/ProblemsBySeverity';
import SystemInformation from './widgets/SystemInformation';
import Item from './widgets/Item';
import URL from './widgets/URL';
import PlainText from './widgets/PlainText';
import GraphClassic from './widgets/GraphClassic';

interface PropsInterface {
  widgetData: any;
  dashboard: any;
  setDashboard: any;
  pageIndex: number;
  widgetIndex: number;
  isEdit: boolean;
  setIsEdit: any;
}

const WidgetManager: React.FC<PropsInterface> = ({
  widgetData,
  dashboard,
  setDashboard,
  pageIndex,
  widgetIndex,
  isEdit,
  setIsEdit
}) => {
  const { t } = useTranslation();

  let widget = null;

  const widget_type = get(widgetData, 'type');

  const WIDGETS = [
    {
      type: WidgetTypeEnum.actionlog,
      name: t('Action Log', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.clock,
      name: t('Clock', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.dataover,
      name: t('Data Overview', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.discovery,
      name: t('Discovery', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.favgraphs,
      name: t('Favorite Graphs', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.favmaps,
      name: t('Favorite Maps', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.geomap,
      name: t('Geo Map', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.svggraph,
      name: t('Graph', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.graph,
      name: t('Graph (classic)', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.graphprototype,
      name: t('Graph Prototype', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.hostavail,
      name: t('Host Availability', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.item,
      name: t('Item value', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.map,
      name: t('Map', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.navtree,
      name: t('Navigation Tree', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.plaintext,
      name: t('Plain Text', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.problemhosts,
      name: t('Problem Hosts', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.problems,
      name: t('Problems', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.problemsbysv,
      name: t('Problems by Severity', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.slareport,
      name: t('SLA Report', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.systeminfo,
      name: t('System Information', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.tophosts,
      name: t('Top Hosts', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.trigover,
      name: t('Trigger Overview', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.url,
      name: t('URL', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.web,
      name: t('Web', { ns: 'monitoring' })
    }
  ];

  const getName = (widgetName: string, widgetType: string) => {
    if (widgetName) {
      return widgetName;
    } else {
      return WIDGETS.find((item) => item.type === widgetType)?.name;
    }
  };

  switch (widget_type) {
    case WidgetTypeEnum.problemsbysv:
      widget = <ProblemsBySeverity widgetData={widgetData} />;
      break;
    case WidgetTypeEnum.systeminfo:
      widget = <SystemInformation widgetData={widgetData} />;
      break;
    case WidgetTypeEnum.problems:
      widget = <Problems widgetData={widgetData} />;
      break;
    case WidgetTypeEnum.item:
      widget = <Item widgetData={widgetData} />;
      break;
    case WidgetTypeEnum.url:
      widget = <URL widgetData={widgetData} />;
      break;
    case WidgetTypeEnum.graph:
      widget = <GraphClassic widgetData={widgetData} />;
      break;
    case WidgetTypeEnum.plaintext:
      widget = <PlainText widgetData={widgetData} />;
      break;
    default:
      widget = null;
      break;
  }

  return (
    <>
      <CardWrapper
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        pageIndex={pageIndex}
        widgetIndex={widgetIndex}
        dashboard={dashboard}
        setDashboard={setDashboard}
        title={getName(get(widgetData, 'name'), get(widgetData, 'type'))}>
        <div>{widget ? <>{widget}</> : <>{JSON.stringify(widgetData)}</>}</div>
      </CardWrapper>
    </>
  );
};

export default WidgetManager;
