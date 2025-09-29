import type { MenuProps } from 'antd';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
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

const NavMenu: React.FC<SidebarProps> = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const ITEMS: MenuItem[] = [
    {
      key: 'monitoring',
      label: t('Monitoring'),
      icon: <RiDashboard3Fill size={20} />,
      children: [
        { key: '/monitoring/dashboard', label: t('Dashboard') },
        {
          key: 'monitoring/vulners',
          label: t('Vulners'),
          children: [
            { key: '/monitoring/vulners/dashboard', label: t('Dashboard') },
            { key: '/monitoring/vulners/cves', label: t('CVEs') },
            { key: '/monitoring/vulners/vulner-hosts', label: t('Hosts') }
          ]
        },
        { key: '/monitoring/problems', label: t('Problems') },
        { key: '/monitoring/hosts', label: t('Hosts') },
        { key: '/monitoring/latest-data', label: t('Latest Data') },
        { key: '/monitoring/maps', label: t('Maps') },
        { key: '/monitoring/custom-dashboard', label: t('Custom dashboards') },
        { key: '/monitoring/discovery', label: t('Discovery') }
      ]
    },
    {
      key: 'inventory',
      label: t('Inventory'),
      icon: <RiDashboardFill size={20} />,
      children: [
        { key: '/inventory/overview', label: t('Overview') },
        { key: '/inventory/hosts', label: t('Hosts') }
      ]
    },
    {
      key: 'reports',
      label: t('Reports'),
      icon: <RiFileChartFill size={20} />,
      children: [
        { key: '/reports/system-information', label: t('System information') },
        { key: '/reports/scheduled-reports', label: t('Scheduled reports') },
        { key: '/reports/availability-report', label: t('Availability report') },
        { key: '/reports/triggers-top-100', label: t('Triggers top 100') },
        { key: '/reports/audit', label: t('Audit') },
        { key: '/reports/action-log', label: t('Action log') },
        { key: '/reports/topology', label: t('Risk Heat Map') },
        { key: '/reports/critical-incident', label: t('Critical Incident Timeline & MTTR') },
        { key: '/reports/top-risk-hosts', label: t('Top Risk Hosts') },
        { key: '/reports/risk-heat', label: t('Risk Heat') },
        {
          key: '/reports/capacity-and-performance-forecast',
          label: t('Capacity & Performance Forecast')
        },
        { key: '/reports/executive-summary', label: t('Executive summary') }
      ]
    },
    {
      key: 'configuration',
      label: t('Configuration'),
      icon: <RiSettings6Fill size={20} />,
      children: [
        { key: '/configuration/host-groups', label: t('Host groups') },
        { key: '/configuration/templates', label: t('Templates') },
        { key: '/configuration/hosts', label: t('Hosts') },
        { key: '/configuration/backup', label: t('Backup') },
        { key: '/configuration/maintenance', label: t('Maintenance') },
        { key: '/configuration/event-correlation', label: t('Event correlation') },
        {
          key: 'actions',
          label: t('Actions'),
          children: [
            { key: '/configuration/actions/0', label: t('Trigger actions') },
            { key: '/configuration/actions/1', label: t('Discovery actions') },
            {
              key: '/configuration/actions/2',
              label: t('Autoregistration actions')
            },
            { key: '/configuration/actions/3', label: t('Internal actions') }
          ]
        },
        { key: '/configuration/discovery', label: t('Discovery') },
        // { key: '/configuration/usb-devices', label: t('USB devices') },
        // { key: '/configuration/usb-device-groups', label: t('USB device groups') },
      ]
    },
    {
      key: 'administration',
      label: t('Administration'),
      icon: <RiAdminFill size={20} />,
      children: [
        {
          key: 'general',
          label: t('General'),
          children: [
            { key: '/administration/general/gui', label: t('GUI') },
            {
              key: '/administration/general/housekeeping-and-audit-log',
              label: t('Housekeeping and Audit log')
            },
            { key: '/administration/general/images', label: t('Images') },
            { key: '/administration/general/macros', label: t('Macros') },
            {
              key: '/administration/general/trigger-displaying-options',
              label: t('Trigger displaying options')
            },
            { key: '/administration/general/other-configuration-parameters', label: t('Other') }
          ]
        },
        { key: '/administration/proxies', label: t('Proxies') },
        { key: '/administration/user-groups', label: t('User groups') },
        { key: '/administration/user-roles', label: t('User roles') },
        { key: '/administration/users', label: t('Users') },
        { key: '/administration/media-types', label: t('Media types') },
        { key: '/administration/scripts', label: t('Scripts') }
      ]
    }
  ];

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
