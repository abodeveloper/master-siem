import { RiSettings6Fill } from '@remixicon/react';
import { get } from 'lodash';
import { useMemo } from 'react';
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
            <RiSettings6Fill />
            <span>{t('Configuration', { ns: 'common' })}</span>
          </>
        )
      },
      {
        title: (
          <NavLink to={'/configuration/host-groups'}>{t('Host groups', { ns: 'common' })}</NavLink>
        )
      },
      {
        title: <>{get(data, 'name', '')}</>
      }
    ],
    [data]
  );
};
