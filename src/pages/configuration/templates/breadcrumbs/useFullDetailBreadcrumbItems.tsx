import { RiSettings6Fill } from '@remixicon/react';
import { Flex } from 'antd';
import ApiService from 'api/ApiService';
import { TemplateMethods } from 'api/Methods';
import { get, isArray, isEmpty, size } from 'lodash';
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
  page: string;
}) => {
  const { t } = useTranslation();

  const { data: apiData, isLoading } = useQuery({
    queryKey: ['template-one', id],
    queryFn: () =>
      id
        ? ApiService.AnyRequest(TemplateMethods.templateGet, {
            templateids: id,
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
                    search: `?hostids=${JSON.stringify([id])}`
                  }}>
                  {t('Items', { ns: 'common' })}
                  {!isEmpty(get(apiData, 'items', [])) && ` ${size(get(apiData, 'items', []))}`}
                </NavLink>
                <NavLink
                  to={{
                    pathname: '/configuration/templates/triggers',
                    search: `?hostids=${JSON.stringify([id])}`
                  }}>
                  {t('Triggers', { ns: 'common' })}
                  {!isEmpty(get(apiData, 'triggers', [])) &&
                    ` ${size(get(apiData, 'triggers', []))}`}
                </NavLink>
                <NavLink
                  to={{
                    pathname: '/configuration/templates/graphs',
                    search: `?hostids=${JSON.stringify([id])}`
                  }}>
                  {t('Graphs', { ns: 'common' })}
                  {!isEmpty(get(apiData, 'graphs', [])) && ` ${size(get(apiData, 'graphs', []))}`}
                </NavLink>
                <NavLink
                  to={{
                    pathname: '/configuration/templates/discovery-rules',
                    search: `?hostids=${JSON.stringify([id])}`
                  }}>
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
