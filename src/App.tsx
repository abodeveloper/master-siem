import type { ThemeConfig } from 'antd';
import { ConfigProvider, theme } from 'antd';
import enUS from 'antd/locale/en_US';
import ruRU from 'antd/locale/ru_RU';
import uzUZ from 'antd/locale/uz_UZ';
import { useTranslation } from 'react-i18next';
import Router from 'router';
import useSettingsStore from 'store/useSettingsStore';
import useThemeStore from 'store/useThemeStore';
import { ThemeProvider } from 'styled-components';
import GlobalStyles from 'styles/global.styles';
import darkTheme from './styles/themes/darkTheme';
import lightTheme from './styles/themes/lightTheme';

function App() {
  const { i18n } = useTranslation();

  const {
    settings: { default_theme }
  } = useSettingsStore();

  const THEME = default_theme === 'dark-theme' ? darkTheme : lightTheme;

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
      colorPrimary: '#095FFC',
      colorBgBase: THEME.globalColors.backgroundBaseColor,
      colorTextBase: THEME.globalColors.textBaseColor,
      borderRadius: 6,
      fontFamily: 'Inter',
      fontSize: 14,

      colorText: THEME.colors.textBasePrimary,
      colorTextSecondary: THEME.colors.textBaseSecondary,
      colorTextTertiary: THEME.colors.textBaseTertiary
    },
    algorithm: [theme.compactAlgorithm]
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
