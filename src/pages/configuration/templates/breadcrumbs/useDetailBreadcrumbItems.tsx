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
    queryKey: ['template-one', id],
    queryFn: () =>
      ApiService.AnyRequest(TemplateMethods.templateGet, {
        templateids: id,
        selectItems: 'extend',
        selectTriggers: 'extend',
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
              <NavLink to={`/configuration/templates/${id}/items`}>
                {t('Items', { ns: 'common' })}
                {!isEmpty(get(apiData, 'items', [])) && ` ${size(get(apiData, 'items', []))}`}
              </NavLink>
              <NavLink to={`/configuration/templates/${id}/triggers`}>
                {t('Triggers', { ns: 'common' })}
                {!isEmpty(get(apiData, 'triggers', [])) && ` ${size(get(apiData, 'triggers', []))}`}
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
    ],
    [apiData, isLoading, t, id]
  );

  return breadcrumbItems;
};
