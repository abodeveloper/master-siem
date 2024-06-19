import useAuth from 'hooks/helpers/useAuth';
import React, { ReactNode } from 'react';

interface IsAuthProps {
  children: ReactNode;
}

const IsAuth: React.FC<IsAuthProps> = ({ children, ...rest }) => {
  const isAuth = useAuth();

  return isAuth ? <>{children}</> : null;
};

export default IsAuth;
