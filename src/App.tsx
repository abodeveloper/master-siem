import Router from 'router';
import useThemeStore from 'store/useThemeStore';
import { ThemeProvider } from 'styled-components';
import darkTheme from './styles/themes/darkTheme';
import lightTheme from './styles/themes/lightTheme';
import GlobalStyles from 'styles/global.styles';
import type { ThemeConfig } from 'antd';
import { ConfigProvider, theme } from 'antd';

function App() {
  const { mode } = useThemeStore();

  const THEME = mode === 'light' ? lightTheme : darkTheme;

  const config: ThemeConfig = {
    token: {
      // colorPrimary: '#0D62FB',
      colorPrimary: '#000',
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
    <ConfigProvider theme={config}>
      <ThemeProvider theme={THEME}>
        <GlobalStyles />
        <Router />
      </ThemeProvider>
    </ConfigProvider>
  );
}

export default App;
