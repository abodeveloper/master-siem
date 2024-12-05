import { RiSettings6Fill } from '@remixicon/react';
import { Flex } from 'antd';
import ApiService from 'api/ApiService';
import { HostMethods } from 'api/Methods';
import { get, isArray, isEmpty, size } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { NavLink } from 'react-router-dom';
import { renderItemWithLoading } from 'utils/helper-return-tsx';

export const useDetailBreadcrumbItems = ({ id }: { id?: string | number | null }) => {
  const { t } = useTranslation();

  const { data: apiData, isLoading } = useQuery({
    queryKey: ['host-one', id],
    queryFn: () =>
      id
        ? ApiService.AnyRequest(HostMethods.hostGet, {
            hostids: id,
            selectItems: 'extend',
            selectTriggers: 'extend',
            selectGraphs: 'extend',
            selectDashboards: 'extend',
            selectDiscoveries: 'extend'
          })
        : null,
    enabled: !!id, // Hook faqat `id` mavjud bo'lganda ishlaydi
    select: (response) => {
      if (isArray(response) && !isEmpty(response)) {
        return response[0];
      }
      return null;
    }
  });

  const breadcrumbItems = useMemo(() => {
    if (id) {
      return [
        {
          title: (
            <>
              <RiSettings6Fill />
              <span>{renderItemWithLoading(t('Configuration', { ns: 'common' }), isLoading)}</span>
            </>
          )
        },
        {
          title: renderItemWithLoading(
            <NavLink to={'/configuration/hosts'}>{t('All Hosts', { ns: 'common' })}</NavLink>,
            isLoading
          )
        },
        {
          title: renderItemWithLoading(
            <Flex align="center" gap={'large'}>
              <div>{get(apiData, 'host', '')}</div>
              <Flex gap={'large'} align="center" style={{ marginLeft: '20px' }}>
                <NavLink to={`/configuration/templates/${id}/items`}>
                  {t('Items', { ns: 'common' })}
                  {!isEmpty(get(apiData, 'items', [])) && ` ${size(get(apiData, 'items', []))}`}
                </NavLink>
                <NavLink to={`/configuration/templates/${id}/triggers`}>
                  {t('Triggers', { ns: 'common' })}
                  {!isEmpty(get(apiData, 'triggers', [])) &&
                    ` ${size(get(apiData, 'triggers', []))}`}
                </NavLink>
                <NavLink to={`/configuration/templates/${id}/graphs`}>
                  {t('Graphs', { ns: 'common' })}
                  {!isEmpty(get(apiData, 'graphs', [])) && ` ${size(get(apiData, 'graphs', []))}`}
                </NavLink>
                <NavLink to={`/configuration/templates/${id}/dashboards`}>
                  {t('Dashboards', { ns: 'common' })}
                  {!isEmpty(get(apiData, 'dashboards', [])) &&
                    ` ${size(get(apiData, 'dashboards', []))}`}
                </NavLink>
                <NavLink to={`/configuration/templates/${id}/discovery-rules`}>
                  {t('Discovery rules', { ns: 'common' })}
                  {!isEmpty(get(apiData, 'discoveries', [])) &&
                    ` ${size(get(apiData, 'discoveries', []))}`}
                </NavLink>
              </Flex>
            </Flex>,
            isLoading
          )
        }
      ];
    }

    // Agar `id` bo'lmasa, umumiy elementlarni qaytaradi
    return [
      {
        title: (
          <>
            <RiSettings6Fill />
            <span>{t('Configuration', { ns: 'common' })}</span>
          </>
        )
      },
      {
        title: <>{t('Items', { ns: 'common' })}</>
      }
    ];
  }, [apiData, isLoading, t, id]);

  return breadcrumbItems;
};
