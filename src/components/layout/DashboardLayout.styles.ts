import { Layout as AntdLayout, Menu as AntdMenu } from 'antd';
import styled from 'styled-components';

const { Header: AntdHeader, Content: AntdContent, Footer: AntdFooter } = AntdLayout;

export const Layout = styled(AntdLayout)`
  min-height: 100vh;
`;

export const Header = styled(AntdHeader)`
  height: initial;
  line-height: initial;
  display: flex;
  background-color: ${(props) => props.theme.colors.backgroundSurfaceDefault};
  padding: ${(props) => props.theme.spacing.spacing16} ${(props) => props.theme.spacing.spacing32};
  box-shadow: 1px 1px 5px ${(props) => props.theme.colors.borderActionNormal};
  justify-content: space-between;
  align-items: center;
  padding: 16px 32px;
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
`;

export const Menu = styled(AntdMenu)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  border: none;
  background-color: transparent;

  .ant-menu-submenu {
    top: 0px !important;
    margin-top: 0px !important;
    margin-right: 12px;
    padding: 0px;

    .ant-menu-submenu-title {
      display: flex;
      align-items: center;
      margin-left: 0px !important;
      font-size: 16px;
      font-weight: 500;
      line-height: 24px;
      letter-spacing: -0.16px;
      color: ${(props) => props.theme.colors.textBaseSecondary};
      margin-inline-start: 6px;
      padding: 8px 12px;
      border-radius: ${(props) => props.theme.radius.radiusxl};
      border: 1px solid transparent;
      &:hover {
        background: ${(props) => props.theme.colors.backgroundButtonTertiary};
      }
    }
    &::after {
      border: none !important;
    }
  }

  .ant-menu-submenu-selected {
    &::after {
      border: none !important;
    }
    .ant-menu-submenu-title {
      color: ${(props) => props.theme.colors.textBasePrimary};
      border-radius: ${(props) => props.theme.radius.radiusxl};
      border: 1px solid ${(props) => props.theme.colors.borderActionNormal};
      box-shadow: 0px 1px 2px 0px rgba(20, 21, 26, 0.05);
    }
  }
`;

export const Content = styled(AntdContent)`
  background-color: ${(props) => props.theme.colors.backgroundSurfaceNeutral};
  padding: ${(props) => props.theme.spacing.spacing32};
  //padding-bottom: 30px;
`;

export const LogoBox = styled.div`
  display: flex;
  align-items: center;
  margin-right: 32px;
  cursor: pointer;
  img {
    width: 50px;
  }
`;

export const RightBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const SearchBtn = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  padding: ${(props) => props.theme.spacing.spacing10};
  border-radius: ${(props) => props.theme.radius.radiusfull};
  background: ${(props) => props.theme.colors.backgroundButtonGhostHover};

  svg {
    display: inline-block;
    width: 16px;
    height: 16px;
    color: ${(props) => props.theme.colors.iconBaseSecondary};
  }
`;

export const MoonSoonBtn = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  padding: ${(props) => props.theme.spacing.spacing10};
  margin-left: ${(props) => props.theme.spacing.spacing32};
  border-radius: ${(props) => props.theme.radius.radiusfull};
  background: ${(props) => props.theme.colors.backgroundButtonGhostHover};

  svg {
    display: inline-block;
    width: 16px;
    height: 16px;
    color: ${(props) => props.theme.colors.backgroundMoonAndSoon};
  }
`;

export const LanguageBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  padding: ${(props) => props.theme.spacing.spacing10};
  border-radius: ${(props) => props.theme.radius.radiusfull};
  margin-left: ${(props) => props.theme.spacing.spacing32};
  background: ${(props) => props.theme.colors.backgroundButtonGhostHover};

  svg {
    display: inline-block;
    width: 16px;
    height: 16px;
    color: ${(props) => props.theme.colors.iconBaseSecondary};
  }
`;

export const ProfileBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  margin-left: ${(props) => props.theme.spacing.spacing32};
`;

export const Footer = styled(AntdFooter)`
  padding: ${(props) => props.theme.spacing.spacing16};
  text-align: center;
  font-size: 14px;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: -0.16px;
  color: ${(props) => props.theme.colors.textBaseTertiary};
  background-color: ${(props) => props.theme.colors.backgroundSurfaceDefault};
`;
