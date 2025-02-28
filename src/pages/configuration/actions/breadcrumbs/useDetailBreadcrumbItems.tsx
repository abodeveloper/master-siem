import { RiSettings6Fill } from '@remixicon/react';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useParams } from 'react-router-dom';
import { renderItemWithLoading } from 'utils/helper-return-tsx';

interface PropsInterface {
  data?: any;
  loading?: boolean;
}

export const useDetailBreadcrumbItems = ({ data, loading = false }: PropsInterface) => {
  const { eventsource } = useParams();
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
          <NavLink to={`/configuration/actions/${eventsource}`}>
            {eventsource == '0'
              ? t('Trigger actions', { ns: 'monitoring' })
              : eventsource == '1'
                ? t('Discovery actions', { ns: 'monitoring' })
                : eventsource == '2'
                  ? t('Autoregistration actions', { ns: 'monitoring' })
                  : eventsource == '3'
                    ? t('Internal actions', { ns: 'monitoring' })
                    : ''}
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
