import { Layout, Button } from 'antd';
import React from 'react';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import useThemeStore from 'store/useThemeStore';
import useAuthStore from 'store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { MoonSunSwitch } from 'components/moon-sun-switch/MoonSunSwitch';
import useUserStore from 'store/useUserStore';
import { get } from 'lodash';

const { Header } = Layout;

type HeaderSideProps = {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
};

const HeaderSide: React.FC<HeaderSideProps> = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate();

  const { setTheme, mode } = useThemeStore();
  const { clearAccessToken } = useAuthStore();
  const { me } = useUserStore();

  const logout = () => {
    clearAccessToken();
    navigate('/login', { replace: true });
  };

  const toggleTheme = () => {
    setTheme(mode === 'dark' ? 'light' : 'dark');
  };

  return (
    <Header
      style={{
        padding: 0,
        border: '1px solid #efefef',
        width: '100%',
        position: 'sticky',
        zIndex: 100,
        backgroundColor: 'white',
        left: 0,
        top: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center'
      }}>
      <Button
        type="text"
        icon={
          collapsed ? (
            <MenuUnfoldOutlined style={{ fontSize: '16px' }} />
          ) : (
            <MenuFoldOutlined style={{ fontSize: '16px' }} />
          )
        }
        onClick={() => {
          setCollapsed(!collapsed);
        }}
        style={{
          marginLeft: '20px'
        }}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'end',
          width: '100%'
        }}>
        <span style={{ marginRight: '20px' }}>
          {get(me, 'username', '')} ({get(me, 'name', '')} {get(me, 'surname', '')})
        </span>
        <MoonSunSwitch
          isMoonActive={mode === 'dark'}
          onClickMoon={() => setTheme('dark')}
          onClickSun={() => setTheme('light')}
        />
        <Button type="text" onClick={logout}>
          Logout
        </Button>
      </div>
    </Header>
  );
};

export default HeaderSide;
