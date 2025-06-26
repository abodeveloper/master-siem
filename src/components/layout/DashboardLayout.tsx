import React from 'react';
import { Outlet } from 'react-router-dom';
import * as S from './DashboardLayout.styles';
import HeaderSide from './components/HeaderSide';
import ChatBot from 'components/molecules/chat-bot/ChatBot';

const DashboardLayout: React.FC = () => {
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
    </S.Layout>
  );
};

export default DashboardLayout;
