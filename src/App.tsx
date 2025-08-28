import type { ThemeConfig } from 'antd';
import { ConfigProvider, theme } from 'antd';
import enUS from 'antd/locale/en_US';
import ruRU from 'antd/locale/ru_RU';
import uzUZ from 'antd/locale/uz_UZ';
import ApiService from 'api/ApiService';
import { SettingsMethods } from 'api/Methods';
import PageSpinner from 'components/page-spinner/PageSpinner';
import useAuth from 'hooks/helpers/useAuth';
import i18next from 'i18next';
import { get } from 'lodash';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import Router from 'router';
import useSettingsStore from 'store/useSettingsStore';
import { ThemeProvider } from 'styled-components';
import GlobalStyles from 'styles/global.styles';
import darkTheme from './styles/themes/darkTheme';
import lightTheme from './styles/themes/lightTheme';

const mapApiLangToI18n = (apiLang: string): string => {
  console.log(`API language received: ${apiLang}`);
  switch (apiLang) {
    case 'en_GB':
    case 'en_US':
    case 'en':
      return 'en';
    case 'ru_RU':
    case 'ru':
      return 'ru';
    case 'bg_BG':
    case 'uz':
      return 'uz';
    default:
      console.warn(`Unknown API language: ${apiLang}, falling back to 'en'`);
      return 'en';
  }
};

function App() {
  const { i18n } = useTranslation();
  const isAuth = useAuth();
  const { settings } = useSettingsStore();
  const [isLanguageSet, setIsLanguageSet] = useState(isAuth ? false: true);

  // API dan default_lang olish
  const { data, isLoading, error } = useQuery({
    queryKey: ['settings'],
    queryFn: () => ApiService.AnyRequest(SettingsMethods.settingsGet, { output: 'extend' }),
    select: (response) => response,
    enabled: isAuth
  });

  // Tilni o'rnatish va holatni yangilash
  useEffect(() => {
    if (data && !isLanguageSet) {
      const apiLang = get(data, 'default_lang', 'en_US');
      const newLang = mapApiLangToI18n(apiLang);
      i18next
        .changeLanguage(newLang)
        .then(() => {
          console.log(
            `App initialized with language: ${newLang}, Current language: ${i18next.language}`
          );

          setIsLanguageSet(true); // Til o'rnatildi
        })
        .catch((err) => {
          console.error(`Failed to initialize language ${newLang}:`, err);
          setIsLanguageSet(true); // Xato bo'lsa ham davom etish uchun
        });
    }
  }, [data, isLanguageSet]);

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
        return uzUZ; // Default locale
    }
  };

  const config: ThemeConfig = {
    token: {
      colorPrimary: THEME.colors.colorPrimary,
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

  // API so'rovi yoki til o'rnatish tugamaguncha loading
  if (isLoading || !isLanguageSet) {
    return <PageSpinner />;
  }

  // Xato holati
  if (error) {
    console.error('Failed to fetch settings:', error);
    return <div>Error loading settings</div>;
  }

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
