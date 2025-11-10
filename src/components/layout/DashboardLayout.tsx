import React from 'react';
import { Outlet } from 'react-router-dom';
import * as S from './DashboardLayout.styles';
import HeaderSide from './components/HeaderSide';
import ChatBot from 'components/molecules/chat-bot/ChatBot';
import ProblemNotifications from 'components/molecules/problems-notifications/ProblemNotifications';
import UnifiedNotifications from 'components/molecules/unifed-notifications/UnifiedNotifications';

const DashboardLayout: React.FC = () => {
  // const notifications = [
  //   {
  //     eventid: '13130234',
  //     resolved: 1,
  //     severity: 4,
  //     title:
  //       '<a href="zabbix.php?action=problem.view&amp;filter_set=1&amp;hostids%5B%5D=10635">SW-100.101</a>',
  //     body: [
  //       '<a href="zabbix.php?action=problem.view&amp;filter_set=1&amp;triggerids%5B%5D=24768">D-Link DES_DGS Switch: Unavailable by ICMP ping</a>',
  //       '<a href="tr_events.php?triggerid=24768&amp;eventid=13130234">2025-07-25 10:43:03</a>'
  //     ]
  //   }
  // ];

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
      {/* <ProblemNotifications/> */}
      <UnifiedNotifications/>
    </S.Layout>
  );
};

export default DashboardLayout;
