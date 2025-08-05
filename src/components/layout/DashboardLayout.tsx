import React from 'react';
import { Outlet } from 'react-router-dom';
import * as S from './DashboardLayout.styles';
import HeaderSide from './components/HeaderSide';
import ChatBot from 'components/molecules/chat-bot/ChatBot';
import ProblemNotifications from 'components/molecules/problems-notifications/ProblemNotifications';

const DashboardLayout: React.FC = () => {

  const notifications = [
    {
      eventid: '13130234',
      resolved: 0,
      severity: 4,
      title: 'SW-100.101',
      body: 'D-Link DES_DGS Switch: Unavailable by ICMP ping'
    }
  ];

  return (
    <S.Layout>
      <HeaderSide />
      <S.Content>
        <Outlet />
      </S.Content>
      <S.Footer>
        Master SIEM - Developed by LLC "Master", Uzbekistan V 1.5.3 ©{new Date().getFullYear()}
      </S.Footer>
      <ChatBot />
      {/* <ProblemNotifications notifications={notifications} /> */}
    </S.Layout>
  );
};

export default DashboardLayout;
