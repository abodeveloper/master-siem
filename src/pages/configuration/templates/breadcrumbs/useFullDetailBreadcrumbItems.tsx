import { RiSettings6Fill } from '@remixicon/react';
import { Flex } from 'antd';
import ApiService from 'api/ApiService';
import { TemplateMethods } from 'api/Methods';
import { get, isArray, isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { NavLink } from 'react-router-dom';
import { renderItemWithLoading } from 'utils/helper-return-tsx';

export const useFullDetailBreadcrumbItems = ({
  id,
  page
}: {
  id?: string | number | null;
  page?: string;
}) => {
  const { t } = useTranslation();

  const { data: apiData, isLoading } = useQuery({
    queryKey: ['template-one', id],
    queryFn: () =>
      id
        ? ApiService.AnyRequest(TemplateMethods.templateGet, {
            templateids: id,
            selectItems: 'count',
            selectTriggers: 'count',
            selectGraphs: 'count',
            selectDashboards: 'count',
            selectDiscoveries: 'count'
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
            <NavLink to={'/configuration/templates'}>
              {t('All templates', { ns: 'common' })}
            </NavLink>,
            isLoading
          )
        },
        {
          title: renderItemWithLoading(
            <Flex align="center" gap={'large'}>
              <div>{get(apiData, 'host', '')}</div>
              <Flex gap={'large'} align="center" style={{ marginLeft: '20px' }}>
                <NavLink
                  to={{
                    pathname: '/configuration/templates/items',
                    search: `?templateids=${JSON.stringify([id])}`
                  }}>
                  {t('Items', { ns: 'common' })}
                  {get(apiData, 'items', 0) > 0 && ` ${get(apiData, 'items', 0)}`}
                </NavLink>
                <NavLink
                  to={{
                    pathname: '/configuration/templates/triggers',
                    search: `?templateids=${JSON.stringify([id])}`
                  }}>
                  {t('Triggers', { ns: 'common' })}
                  {get(apiData, 'triggers', 0) > 0 && ` ${get(apiData, 'triggers', 0)}`}
                </NavLink>
                <NavLink
                  to={{
                    pathname: '/configuration/templates/graphs',
                    search: `?templateids=${JSON.stringify([id])}`
                  }}>
                  {t('Graphs', { ns: 'common' })}
                  {get(apiData, 'graphs', 0) > 0 && ` ${get(apiData, 'graphs', 0)}`}
                </NavLink>
                <NavLink
                  to={{
                    pathname: '/configuration/templates/discovery-rules',
                    search: `?templateids=${JSON.stringify([id])}`
                  }}>
                  {t('Discovery rules', { ns: 'common' })}
                  {get(apiData, 'discoveries', 0) > 0 && ` ${get(apiData, 'discoveries', 0)}`}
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
        title: (
          <NavLink to={'/configuration/templates'}>{t('All templates', { ns: 'common' })}</NavLink>
        )
      },
      {
        title: <>{page}</>
      }
    ];
  }, [apiData, isLoading, t, id]);

  return breadcrumbItems;
};
