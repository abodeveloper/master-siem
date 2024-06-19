import {
  RiLogoutBoxFill,
  RiMoonClearFill,
  RiSearch2Fill,
  RiSettings5Fill,
  RiShieldUserFill,
  RiSunFill,
  RiGlobalFill
} from '@remixicon/react';
import { Dropdown, type MenuProps } from 'antd';

import Logo from 'assets/images/Logo.svg';
import Avatar from 'assets/images/avatar.svg';
import { get } from 'lodash';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from 'store/useAuthStore';
import useThemeStore from 'store/useThemeStore';
import useUserStore from 'store/useUserStore';
import * as S from '../DashboardLayout.styles';
import NavMenu from './NavMenu';
import { LANGUAGES } from 'constants/language.constants';
import { useTranslation } from 'react-i18next';
import UZIcon from 'assets/images/lang-icons/uz.svg';
import RUIcon from 'assets/images/lang-icons/ru.svg';
import ENIcon from 'assets/images/lang-icons/en.svg';

type HeaderSideProps = {};

const HeaderSide: React.FC<HeaderSideProps> = () => {
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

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

  const currentLanguage = i18n.language;

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  const LANGUAGE_ITEMS: MenuProps['items'] = LANGUAGES.map((item, index) => ({
    label: <div className={currentLanguage === item.code ? 'active-lang' : ''}>{item.label}</div>,
    key: item.code.toString(),
    onClick: () => changeLanguage(item.code)
    // icon: (
    //   <img
    //     src={item.code === 'uz' ? UZIcon : item.code === 'ru' ? RUIcon : ENIcon}
    //     alt="icon"
    //     style={{ width: '20px', height: '20px' }}
    //   />
    // )
  }));

  const PROFILE_ITEMS: MenuProps['items'] = [
    {
      label: (
        <div className="user">
          <div className="left">
            <RiShieldUserFill className="avatar" />
          </div>
          <div className="right">
            <div className="username">{get(me, 'username', '')}</div>
            <div className="role">
              {get(me, 'name', '')} {get(me, 'surname', '')}
            </div>
          </div>
        </div>
      ),
      key: '0'
    },
    {
      label: <div>Settings</div>,
      key: '1',
      icon: <RiSettings5Fill />
    },
    {
      type: 'divider'
    },
    {
      label: <div>Logout</div>,
      key: '3',
      icon: <RiLogoutBoxFill />,
      onClick: logout
    }
  ];

  return (
    <S.Header>
      <S.LogoBox>
        <img src={Logo} alt="" onClick={() => navigate('/monitoring')} />
      </S.LogoBox>
      <NavMenu />
      <S.RightBox>
        <S.SearchBtn onClick={() => changeLanguage('uz')}>
          <RiSearch2Fill />
        </S.SearchBtn>
        <S.LanguageBox>
          <Dropdown placement="bottomRight" menu={{ items: LANGUAGE_ITEMS }} trigger={['hover']}>
            <RiGlobalFill onClick={(e) => e.preventDefault()} />
          </Dropdown>
        </S.LanguageBox>
        <S.MoonSoonBtn onClick={toggleTheme}>
          {mode === 'dark' ? <RiSunFill /> : <RiMoonClearFill />}
        </S.MoonSoonBtn>
        <S.ProfileBox>
          <Dropdown menu={{ items: PROFILE_ITEMS }} trigger={['click']}>
            <img src={Avatar} alt="" onClick={(e) => e.preventDefault()} />
          </Dropdown>
        </S.ProfileBox>
      </S.RightBox>
    </S.Header>
  );
};

export default HeaderSide;
