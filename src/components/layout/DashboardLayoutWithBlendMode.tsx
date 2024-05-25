import { Outlet } from 'react-router-dom';

const DashboardLayoutWithBlendMode = () => {
  return (
    <div>
      <div
        style={{
          backgroundImage: `url(/images/rectangle.png)`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
        className="pb-8 pt-8"
      />
      <Outlet />
    </div>
  );
};

export default DashboardLayoutWithBlendMode;
