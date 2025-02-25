import * as echarts from 'echarts';
import ReactECharts from 'echarts-for-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import useSettingsStore from 'store/useSettingsStore';

// Tema JSON'ini ro'yxatdan o'tkazish
const lightThemeJson = {
  backgroundColor: 'transparent',
  titleColor: '#333333'
};

const darkThemeJson = {
  backgroundColor: 'transparent',
  titleColor: '#ffffff'
};

// ECharts mavzusini ro'yxatdan o'tkazish
echarts.registerTheme('custom-light-theme', lightThemeJson);
echarts.registerTheme('custom-dark-theme', darkThemeJson);

interface CustomEchartProps {
  option?: any;
  style?: React.CSSProperties;
  showLoading?: boolean;
  loadingOption?: object;
}

const CustomReactEchart: React.FC<CustomEchartProps> = ({
  option,
  showLoading,
  style,
  ...rest
}) => {
  const { t } = useTranslation();

  const { settings } = useSettingsStore();
  const default_theme = settings?.default_theme || 'blue-theme';

  return (
    <ReactECharts
      option={option}
      theme={default_theme === 'dark-theme' ? 'custom-dark-theme' : 'custom-light-theme'}
      style={{ width: '100%', ...style }}
      showLoading={showLoading} // loading holatini boshqarish
      loadingOption={
        {
          // text: t('Loading ...'),
          // color: '#c23531',
          // textColor: '#000',
          // maskColor: 'rgba(255, 255, 255, 0.8)',
          // zlevel: 0
        }
      }
      {...rest}
    />
  );
};

export default CustomReactEchart;
