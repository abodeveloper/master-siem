import type { MenuProps } from 'antd';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import * as S from '../DashboardLayout.styles';

import {
  RiAdminFill,
  RiDashboard3Fill,
  RiDashboardFill,
  RiFileChartFill,
  RiSettings6Fill
} from '@remixicon/react';

type SidebarProps = {};

type MenuItem = Required<MenuProps>['items'][number];

const ITEMS: MenuItem[] = [
  {
    key: 'monitoring',
    label: 'Monitoring',
    icon: <RiDashboard3Fill size={20} />,
    children: [
      { key: '/monitoring/dashboard', label: 'Dashboard' },
      {
        key: 'monitoring/vulners',
        label: 'Vulners',
        children: [
          { key: '/monitoring/vulners/dashboard', label: 'Dashboard' },
          { key: '/monitoring/vulners/cves', label: 'CVEs' },
          { key: '/monitoring/vulners/vulner-hosts', label: 'Hosts' }
        ]
      },
      { key: '/monitoring/problems', label: 'Problems' },
      { key: '/monitoring/hosts', label: 'Hosts' },
      { key: '/monitoring/latest-data', label: 'Latest Data' },
      { key: '/monitoring/maps', label: 'Maps' },
      { key: '/monitoring/custom-dashboard', label: 'Custom dashboards' },
      { key: '/monitoring/discovery', label: 'Discovery' }
    ]
  },
  // {
  //   key: 'services',
  //   label: 'Services',
  //   icon: <RiServerFill size={20} />,
  //   children: [
  //     // { key: '/services/services', label: 'Services' },
  //     // { key: '/services/service-actions', label: 'Service actions' },
  //     // { key: '/services/sla', label: 'SLA' },
  //     // { key: '/services/sla-report', label: 'SLA report' }
  //   ]
  // },
  {
    key: 'inventory',
    label: 'Inventory',
    icon: <RiDashboardFill size={20} />,
    children: [
      { key: '/inventory/overview', label: 'Overview' },
      { key: '/inventory/hosts', label: 'Hosts' }
    ]
  },
  {
    key: 'reports',
    label: 'Reports',
    icon: <RiFileChartFill size={20} />,
    children: [
      { key: '/reports/system-information', label: 'System information' },
      { key: '/reports/scheduled-reports', label: 'Scheduled reports' },
      { key: '/reports/availability-report', label: 'Availability report' },
      { key: '/reports/triggers-top-100', label: 'Triggers top 100' },
      { key: '/reports/audit', label: 'Audit' },
      { key: '/reports/action-log', label: 'Action log' },
      { key: '/reports/topology', label: 'Risk Heat Map' },
      { key: '/reports/critical-incident', label: 'Critical Incident Timeline & MTTR' }
      // { key: '/reports/notifications', label: 'Notifications' }
    ]
  },
  {
    key: 'configuration',
    label: 'Configuration',
    icon: <RiSettings6Fill size={20} />,
    children: [
      { key: '/configuration/host-groups', label: 'Host groups' },
      { key: '/configuration/templates', label: 'Templates' },
      { key: '/configuration/hosts', label: 'Hosts' },
      { key: '/configuration/backup', label: 'Backup' },
      { key: '/configuration/maintenance', label: 'Maintenance' },
      { key: '/configuration/event-correlation', label: 'Event correlation' },
      {
        key: 'actions',
        label: 'Actions',
        children: [
          { key: '/configuration/actions/0', label: 'Trigger actions' },
          { key: '/configuration/actions/1', label: 'Discovery actions' },
          {
            key: '/configuration/actions/2',
            label: 'Autoregistration actions'
          },
          { key: '/configuration/actions/3', label: 'Internal actions' }
        ]
      },
      { key: '/configuration/discovery', label: 'Discovery' }
    ]
  },
  {
    key: 'administration',
    label: 'Administration',
    icon: <RiAdminFill size={20} />,
    children: [
      {
        key: 'general',
        label: 'General',
        children: [
          { key: '/administration/general/gui', label: 'GUI' },
          // { key: '/administration/general/autoregistration', label: 'Autoregistration' },
          {
            key: '/administration/general/housekeeping-and-audit-log',
            label: 'Housekeeping and Audit log'
          },
          // { key: '/administration/general/audit-log', label: 'Audit log' },
          { key: '/administration/general/images', label: 'Images' },
          // { key: '/administration/general/icon-mapping', label: 'Icon mapping' },
          // { key: '/administration/general/regular-expressions', label: 'Regular expressions' },
          { key: '/administration/general/macros', label: 'Macros' },
          {
            key: '/administration/general/trigger-displaying-options',
            label: 'Trigger displaying options'
          },
          // { key: '/administration/general/geographical-maps', label: 'Geographical maps' },
          // { key: '/administration/general/modules', label: 'Modules' },
          // { key: '/administration/general/api-tokens', label: 'API tokens' },
          { key: '/administration/general/other-configuration-parameters', label: 'Other' }
        ]
      },
      { key: '/administration/proxies', label: 'Proxies' },
      { key: '/administration/user-groups', label: 'User groups' },
      { key: '/administration/user-roles', label: 'User roles' },
      { key: '/administration/users', label: 'Users' },
      { key: '/administration/media-types', label: 'Media types' },
      { key: '/administration/scripts', label: 'Scripts' }
    ]
  }
];

const NavMenu: React.FC<SidebarProps> = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <S.Menu
      onSelect={({ key }) => {
        navigate(key);
      }}
      selectedKeys={[location.pathname]}
      mode="horizontal"
      items={ITEMS}
    />
  );
};

export default NavMenu;
