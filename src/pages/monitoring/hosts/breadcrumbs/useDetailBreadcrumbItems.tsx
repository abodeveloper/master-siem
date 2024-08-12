import { useMemo } from 'react';
import { RiDashboard3Fill } from '@remixicon/react';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

interface PropsInterface {
  data?: any;
}

export const useDetailBreadcrumbItems = ({ data }: PropsInterface) => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: (
          <>
            <RiDashboard3Fill />
            <span>{t('Monitoring', { ns: 'common' })}</span>
          </>
        )
      },
      {
        title: <NavLink to={'/monitoring/hosts'}>{t('Hosts', { ns: 'common' })}</NavLink>
      },
      {
        title: <>{get(data, 'name', '')}</>
      }
    ],
    [data]
  );
};
