import { RiFileChartFill, RiSettings6Fill } from '@remixicon/react';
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
            <RiFileChartFill />
            <span>{renderItemWithLoading(t('Reports', { ns: 'reports' }), loading)}</span>
          </>
        )
      },
      {
        title: renderItemWithLoading(
          <NavLink to={'/reports/scheduled-reports'}>
            {t('Scheduled reports', { ns: 'reports' })}
          </NavLink>,
          loading
        )
      },
      {
        title: renderItemWithLoading(<>{get(data, 'name', '')}</>, loading)
      }
    ],
    [data, loading]
  );
};
