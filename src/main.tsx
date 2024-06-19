import App from 'App';
import type { ThemeConfig } from 'antd';
import { ConfigProvider, theme } from 'antd';
import queryClient from 'query-store/query';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClientProvider } from 'react-query';
import './index.css';
import './i18n';

const config: ThemeConfig = {
  token: {
    colorPrimary: '#0D62FB'
  },
  algorithm: [theme.compactAlgorithm]
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider theme={config}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </ConfigProvider>
  </React.StrictMode>
);
