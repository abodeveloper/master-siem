import { WidgetTypeEnum } from 'enums/widget-type.enum';
import { get } from 'lodash';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CardWrapper from './CardWrapper';
import ActionLog from './widgets/ActionLog';
import DiscoveryStatus from './widgets/DiscoveryStatus';
import GraphClassic from './widgets/GraphClassic';
import HostAvailability from './widgets/HostAvailability';
import Item from './widgets/Item';
import PlainText from './widgets/PlainText';
import ProblemHosts from './widgets/ProblemHosts';
import Problems from './widgets/Problems';
import ProblemsBySeverity from './widgets/ProblemsBySeverity';
import SystemInformation from './widgets/SystemInformation';
import URL from './widgets/URL';
import WebMonitoring from './widgets/WebMonitoring';

interface PropsInterface {
  widgetData: any;
  dashboard: any;
  setDashboard: any;
  pageIndex: number;
  widgetIndex: number;
  isEdit: boolean;
  setIsEdit: any;
  rangeDate: {
    time_from: string | number;
    time_till: string | number;
  };
}

const WidgetManager: React.FC<PropsInterface> = ({
  widgetData,
  dashboard,
  setDashboard,
  pageIndex,
  widgetIndex,
  isEdit,
  setIsEdit,
  rangeDate
}) => {
  const { t } = useTranslation();
  const [widget, setWidget] = useState<React.ReactNode>(null); // Add state for widget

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

  useEffect(() => {
    // Update widget when widget_type changes
    switch (widget_type) {
      case WidgetTypeEnum.problemsbysv:
        setWidget(<ProblemsBySeverity widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.actionlog:
        setWidget(<ActionLog widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.discovery:
        setWidget(<DiscoveryStatus widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.web:
        setWidget(<WebMonitoring widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.problemhosts:
        setWidget(<ProblemHosts widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.hostavail:
        setWidget(<HostAvailability widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.systeminfo:
        setWidget(<SystemInformation widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.problems:
        setWidget(<Problems widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.item:
        setWidget(<Item widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.url:
        setWidget(<URL widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.graph:
        setWidget(<GraphClassic widgetData={widgetData} rangeDate={rangeDate} />);
        break;
      case WidgetTypeEnum.plaintext:
        setWidget(<PlainText widgetData={widgetData} />);
        break;
      default:
        setWidget(null);
        break;
    }
  }, [widget_type, widgetData, rangeDate]);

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
        <div>{widget ? <>{widget}</> : <></>}</div>
      </CardWrapper>
    </>
  );
};

export default WidgetManager;
