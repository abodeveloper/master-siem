import type { ThemeConfig } from 'antd';
import { ConfigProvider, theme } from 'antd';
import enUS from 'antd/locale/en_US';
import ruRU from 'antd/locale/ru_RU';
import uzUZ from 'antd/locale/uz_UZ';
import { useTranslation } from 'react-i18next';
import Router from 'router';
import useSettingsStore from 'store/useSettingsStore';
import { ThemeProvider } from 'styled-components';
import GlobalStyles from 'styles/global.styles';
import darkTheme from './styles/themes/darkTheme';
import lightTheme from './styles/themes/lightTheme';

function App() {
  const { i18n } = useTranslation();

  const { settings } = useSettingsStore();

  const THEME = settings?.default_theme === 'dark-theme' ? darkTheme : lightTheme;

  // Joriy tilga qarab locale tanlash
  const currentLocale = () => {
    switch (i18n.language) {
      case 'uz':
        return uzUZ;
      case 'ru':
        return ruRU;
      case 'en':
        return enUS;
      default:
        return uzUZ; // Default til, agar biror til tanlanmagan bo'lsa
    }
  };

  const config: ThemeConfig = {
    token: {
      colorPrimary: '#722ED1',
      colorBgContainer: THEME.globalColors.colorBgContainer,
      colorBgBase: THEME.globalColors.colorBgBase,
      colorTextBase: THEME.globalColors.textBaseColor,
      colorText: THEME.colors.textBasePrimary,
      borderRadius: 6,
      fontFamily: 'Inter',
      fontSize: 14
    },
    algorithm:
      settings?.default_theme === 'dark-theme'
        ? [theme.darkAlgorithm, theme.compactAlgorithm]
        : [theme.compactAlgorithm]
  };
  
  return (
    <ConfigProvider theme={config} locale={currentLocale()}>
      <ThemeProvider theme={THEME}>
        <GlobalStyles />
        <Router />
      </ThemeProvider>
    </ConfigProvider>
  );
}

export default App;
