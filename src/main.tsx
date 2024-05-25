import App from 'App';
import type { ThemeConfig } from 'antd';
import { ConfigProvider, theme } from 'antd';
import PageSpinner from 'components/page-spinner/PageSpinner';
import queryClient from 'query-store/query';
import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClientProvider } from 'react-query';
import { BrowserRouter } from 'react-router-dom';
import './index.css';

const config: ThemeConfig = {
  token: {
    // colorPrimary: '#0D80A1',
    colorPrimary: '#87BF58',
    // colorTextBase: 'yellow',
    fontSize: 15
  },
  components: {
    Layout: {
      // bodyBg: 'rgb(196, 44, 44)',
      // footerBg: 'green',
      // headerBg: 'blue'
    }
  },
  algorithm: [theme.compactAlgorithm]
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider theme={config}>
      <BrowserRouter>
        <Suspense fallback={<PageSpinner />}>
          <QueryClientProvider client={queryClient}>
            <App />
          </QueryClientProvider>
        </Suspense>
      </BrowserRouter>
    </ConfigProvider>
  </React.StrictMode>
);
