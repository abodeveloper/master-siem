import { RiDashboard3Fill } from '@remixicon/react';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { renderItemWithLoading } from 'utils/helper-return-tsx';

interface PropsInterface {
  data?: any;
  loading?: boolean;
}

export const useDetailBreadcrumbItems = ({ data, loading = false }: PropsInterface) => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: (
          <>
            <RiDashboard3Fill />
            <span>{renderItemWithLoading(t('Inventory', { ns: 'common' }), loading)}</span>
          </>
        )
      },
      {
        title: renderItemWithLoading(
          <NavLink to={'/inventory/hosts'}>{t('Hosts', { ns: 'common' })}</NavLink>,
          loading
        )
      },
      {
        title: renderItemWithLoading(<>{get(data, 'host.host', '')}</>, loading)
      }
    ],
    [data, loading]
  );
};
