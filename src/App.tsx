import Router from 'router';
import useThemeStore from 'store/useThemeStore';
import { ThemeProvider } from 'styled-components';
import darkTheme from './styles/themes/darkTheme';
import lightTheme from './styles/themes/lightTheme';
import GlobalStyles from 'styles/global.styles';

function App() {
  const { mode } = useThemeStore();

  return (
    <>
      <ThemeProvider theme={mode === 'light' ? lightTheme : darkTheme}>
        <GlobalStyles />
        <Router />
      </ThemeProvider>
    </>
  );
}

export default App;
