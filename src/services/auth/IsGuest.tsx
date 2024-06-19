import useAuth from 'hooks/helpers/useAuth';
import React, { ReactNode } from 'react';

interface IsGuestProps {
  children: ReactNode;
}

const IsGuest: React.FC<IsGuestProps> = ({ children, ...rest }) => {
  const isAuth = useAuth();

  return !isAuth ? <>{children}</> : null;
};

export default IsGuest;
