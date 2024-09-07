import { RiAdminFill } from '@remixicon/react';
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
            <RiAdminFill />
            <span>{renderItemWithLoading(t('Administration', { ns: 'common' }), loading)}</span>
          </>
        )
      },
      {
        title: renderItemWithLoading(
          <NavLink to={'/administration/user-groups'}>
            {t('User groups', { ns: 'common' })}
          </NavLink>,
          loading
        )
      },
      {
        title: renderItemWithLoading(<>{get(data, 'username', '')}</>, loading)
      }
    ],
    [data, loading]
  );
};
