import React from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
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
}

const CustomReactEchart: React.FC<CustomEchartProps> = ({ option, style, ...rest }) => {
  const {
    settings: { default_theme }
  } = useSettingsStore();

  return (
    <ReactECharts
      option={option}
      theme={default_theme === 'dark-theme' ? 'custom-dark-theme' : 'custom-light-theme'}
      style={{ width: '100%', ...style }}
      {...rest}
    />
  );
};

export default CustomReactEchart;
