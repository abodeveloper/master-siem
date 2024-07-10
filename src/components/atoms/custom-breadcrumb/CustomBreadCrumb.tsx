import { BreadcrumbProps } from 'antd';
import React from 'react';
import { StyledBreadcrumb } from './CustomBreadCrumb.styles';

// Define props interface
interface MyButtonProps extends BreadcrumbProps {
  children?: React.ReactNode;
}

// Create your component
const CustomBreadCrumb: React.FC<MyButtonProps> = ({ children, ...rest }) => {
  return <StyledBreadcrumb {...rest}>{children}</StyledBreadcrumb>;
};

export default CustomBreadCrumb;

// const BREADCRUMB_ITEMS = [
//   {
//     title: (
//       <>
//         <RiDashboard3Fill />
//         <span>Dashboard</span>
//       </>
//     )
//   },
//   {
//     title: (
//       <NavLink to={'/monitoring/hosts'}>
//         <span>Hosts</span>
//       </NavLink>
//     )
//   },
//   {
//     title: <>Hosts detail</>
//   }
// ];

// <CustomBreadCrumb items={BREADCRUMB_ITEMS} />;
