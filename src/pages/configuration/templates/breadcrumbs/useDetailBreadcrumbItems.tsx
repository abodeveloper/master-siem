import { RiSettings6Fill } from '@remixicon/react';
import { Flex } from 'antd';
import ApiService from 'api/ApiService';
import { TemplateMethods } from 'api/Methods';
import { get, isArray, isEmpty, size } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { NavLink, useParams } from 'react-router-dom';
import { renderItemWithLoading } from 'utils/helper-return-tsx';

export const useDetailBreadcrumbItems = () => {
  const { t } = useTranslation();
  const { id } = useParams();

  const { data: apiData, isLoading } = useQuery({
    queryKey: ['template-one-breadcrumb', id],
    queryFn: () =>
      ApiService.AnyRequest(TemplateMethods.templateGet, {
        templateids: id,
        selectItems: 'count',
        selectTriggers: 'count',
        selectGraphs: 'extend',
        selectDashboards: 'extend',
        selectDiscoveries: 'extend'
      }),
    select: (response) => {
      if (isArray(response) && !isEmpty(response)) {
        console.log(response[0]);
        return response[0];
      }
      return null;
    }
  });

  const breadcrumbItems = useMemo(
    () => [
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
          <NavLink to={'/configuration/templates'}>{t('All Templates', { ns: 'common' })}</NavLink>,
          isLoading
        )
      },
      {
        title: renderItemWithLoading(
          <Flex align="center" gap={'large'}>
            <div>{get(apiData, 'name', '')}</div>
            <Flex gap={'large'} align="center">
              <NavLink
                to={{
                  pathname: '/configuration/templates/items',
                  search: `?templateids=${JSON.stringify([id])}`
                }}>
                {t('Items', { ns: 'common' })}
                {get(apiData, 'items', 0) > 0 && ` ${get(apiData, 'items')}`}
              </NavLink>
              <NavLink
                to={{
                  pathname: '/configuration/templates/triggers',
                  search: `?templateids=${JSON.stringify([id])}`
                }}>
                {t('Triggers', { ns: 'common' })}
                {get(apiData, 'triggers', 0) > 0 && ` ${get(apiData, 'triggers')}`}
              </NavLink>
              <NavLink
                to={{
                  pathname: '/configuration/templates/graphs',
                  search: `?templateids=${JSON.stringify([id])}`
                }}>
                {t('Graphs', { ns: 'common' })}
                {get(apiData, 'graphs', 0) > 0 && ` ${get(apiData, 'graphs')}`}
              </NavLink>
              <NavLink
                to={{
                  pathname: '/configuration/templates/dashboards',
                  search: `?templateids=${JSON.stringify([id])}`
                }}>
                {t('Dashboards', { ns: 'common' })}
                {get(apiData, 'dashboards', 0) > 0 && ` ${get(apiData, 'dashboards')}`}
              </NavLink>
              <NavLink
                to={{
                  pathname: '/configuration/templates/discovery-rules',
                  search: `?templateids=${JSON.stringify([id])}`
                }}>
                {t('Discovery rules', { ns: 'common' })}
                {get(apiData, 'discoveries', 0) > 0 && ` ${get(apiData, 'discoveries')}`}
              </NavLink>
            </Flex>
          </Flex>,
          isLoading
        )
      }
    ],
    [apiData, isLoading, t, id]
  );

  return breadcrumbItems;
};
