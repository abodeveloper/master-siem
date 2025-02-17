import { RiSettings6Fill } from '@remixicon/react';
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
            <RiSettings6Fill />
            <span>{renderItemWithLoading(t('Configuration', { ns: 'common' }), loading)}</span>
          </>
        )
      },
      {
        title: renderItemWithLoading(
          <NavLink to={'/configuration/actions/trigger-actions'}>
            {t('Trigger actions', { ns: 'common' })}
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
