import React from 'react';
import { Outlet } from 'react-router-dom';
import * as S from './DashboardLayout.styles';
import HeaderSide from './components/HeaderSide';

const DashboardLayout: React.FC = () => {
  return (
    <S.Layout>
      <HeaderSide />
      <S.Content>
        <Outlet />
      </S.Content>
      <S.Footer>
        Sector SIEM - Developed by ООО «SECTOR», Узбекистан V 1.5.3 ©{new Date().getFullYear()}
      </S.Footer>
    </S.Layout>
  );
};

export default DashboardLayout;
