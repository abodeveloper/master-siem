import {
  BarChartOutlined,
  BarsOutlined,
  DashboardOutlined,
  FieldTimeOutlined,
  SettingOutlined
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Divider, Layout, Menu, theme } from 'antd';
import React, { useState } from 'react';
import { useHref, useNavigate } from 'react-router-dom';
import useThemeStore from 'store/useThemeStore';
import Logo from 'assets/images/logo.png';
import LogoWhite from 'assets/images/logo-white.png';
import LogoSmall from 'assets/images/favicon-white.png';

const { Sider } = Layout;

type SidebarProps = {
  collapsed: boolean;
};

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  type?: 'group'
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
    type
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem('Monitoring', 'monitoring', <DashboardOutlined />, [
    getItem('Dashboard', '/monitoring/dashboard'),
    getItem('Problems', '/monitoring/problems'),
    getItem('Hosts', '/monitoring/hosts'),
    getItem('Latest data', '/monitoring/latest-data'),
    getItem('Maps', '/monitoring/maps'),
    getItem('Discovery', 'discovery', null, [
      getItem('Discovery rule', '/monitoring/discovery/discovery-rule'),
      getItem('Discovery host', '/monitoring/discovery/discovery-host'),
      getItem('Discovery service', '/monitoring/discovery/discovery-service'),
      getItem('Discovery check', '/monitoring/discovery/discovery-check')
    ])
  ]),
  getItem('Services', 'services', <FieldTimeOutlined />, [
    getItem('Services', '/services/services'),
    getItem('Service actions', '/services/service-actions'),
    getItem('SLA', '/services/sla'),
    getItem('SLA report', '/services/sla-report')
  ]),
  getItem('Inventory', 'inventory', <BarsOutlined />, [
    getItem('Overview', '/inventory/overview'),
    getItem('Hosts', '/inventory/hosts')
  ]),
  getItem('Reports', 'reports', <BarChartOutlined />, [
    getItem('System information', '/reports/system-information'),
    getItem('Scheduled reports', '/reports/scheduled-reports'),
    getItem('Availability report', '/reports/availability-report'),
    getItem('Triggers top 100', '/reports/triggers-top-100'),
    getItem('Audit', '/reports/audit'),
    getItem('Action log', '/reports/action-log'),
    getItem('Notifications', '/reports/notifications')
  ]),
  getItem('Configuration', 'configuration', <SettingOutlined />, [
    getItem('Host groups', '/configuration/host-groups'),
    getItem('Templates', '/configuration/templates'),
    getItem('Hosts', '/configuration/hosts'),
    getItem('Maintenance', '/configuration/maintenance'),
    getItem('Actions', 'actions', null, [
      getItem('Trigger actions', '/configuration/actions/trigger-actions'),
      getItem('Discovery actions', '/configuration/actions/discovery-actions'),
      getItem('Autoregistration actions', '/configuration/actions/autoregistration-actions'),
      getItem('Internal actions', '/configuration/actions/internal-actions')
    ]),
    getItem('Event correlation', '/configuration/event-correlation'),
    getItem('Discovery', '/configuration/discovery')
  ])
];

interface LevelKeysProps {
  key?: string;
  children?: LevelKeysProps[];
}

const getLevelKeys = (items1: LevelKeysProps[]) => {
  const key: Record<string, number> = {};
  const func = (items2: LevelKeysProps[], level = 1) => {
    items2.forEach((item) => {
      if (item.key) {
        key[item.key] = level;
      }
      if (item.children) {
        return func(item.children, level + 1);
      }
    });
  };
  func(items1);
  return key;
};

const levelKeys = getLevelKeys(items as LevelKeysProps[]);

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const navigate = useNavigate();

  const { mode } = useThemeStore();

  const location = useHref();
  const currentSection = location.split('/')[1];
  const currentRoute = location.split('/')[2];

  const [stateOpenKeys, setStateOpenKeys] = useState([currentSection, currentRoute]);

  const onOpenChange: MenuProps['onOpenChange'] = (openKeys) => {
    const currentOpenKey = openKeys.find((key) => stateOpenKeys.indexOf(key) === -1);
    open;
    if (currentOpenKey !== undefined) {
      setStateOpenKeys(
        openKeys
          // remove current level all child
          .filter((key) => levelKeys[key] <= levelKeys[currentOpenKey])
      );
    } else {
      // close
      setStateOpenKeys(openKeys);
    }
  };

  const {
    token: { colorBgContainer, borderRadiusLG, colorBorder }
  } = theme.useToken();

  return (
    <Sider
      style={{
        overflow: 'auto',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0
      }}
      theme={mode}
      trigger={null}
      width={250}
      collapsible
      collapsed={collapsed}>
      <div
        style={{
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
        {!collapsed ? (
          <>
            {mode == 'dark' ? (
              <img src={LogoWhite} width={'100px'} alt="" />
            ) : (
              <img src={Logo} width={'100px'} alt="" />
            )}
          </>
        ) : (
          <img src={LogoSmall} width={'35px'} alt="" />
        )}
      </div>
      <Divider style={{ margin: 0 }} />
      <Menu
        onSelect={({ key }) => {
          navigate(key);
        }}
        selectedKeys={[location]}
        theme={mode}
        mode="inline"
        items={items}
        // defaultSelectedKeys={['231']}
        openKeys={stateOpenKeys}
        onOpenChange={onOpenChange}
      />
    </Sider>
  );
};

export default Sidebar;
