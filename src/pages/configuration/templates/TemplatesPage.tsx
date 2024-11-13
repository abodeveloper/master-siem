import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import { TemplateMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CreateButton from 'components/molecules/create-button/CreateButton';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomFilterDrawer from 'components/molecules/custom-filter-drawer/CustomFilterDrawer';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FilterButton from 'components/molecules/filter-button/FilterButton';
import { get, isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useLocation, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import config from 'utils/config';
import { paramsStrToObj } from 'utils/helper';
import FilterForm from './_components/FilterForm';
import ImportTemplates from './_components/ImportTemplates';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import useFooterElements from './useFooterElements';
import { useTemplatesColumns } from './useTemplatesColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  groupids: string[];
  name: string;
  evaltype: string;
  tags: { tag: string; value: string; operator: string }[];
};

const TemplatesPage = () => {
  const { t } = useTranslation();
  const [filterOpen, setFilterOpen] = useState(false);
  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const filterFields = {
    name: searchParams.get('name') || '',
    groupids: searchParams.get('groupids')
      ? JSON.parse(String(searchParams.get('groupids')))
      : null,
    evaltype: searchParams.get('evaltype') || '0',
    tags: searchParams.get('tags')
      ? JSON.parse(String(searchParams.get('tags')))
      : [{ tag: '', value: '', operator: '0' }]
  };

  const defaultFilters = {
    output: 'extend',
    selectHosts: 'extend',
    selectItems: 'extend',
    selectTags: 'extend',
    selectInheritedTags: 'extend',
    selectTriggers: 'extend',
    selectGraphs: 'extend',
    selectDashboards: 'extend',

    //filters

    ...(get(filterFields, 'groupids') && {
      groupids: isEmpty(get(filterFields, 'groupids')) ? null : get(filterFields, 'groupids')
    }),

    ...(get(filterFields, 'tags') && {
      tags:
        get(filterFields, 'tags').filter(
          (tag: { tag: string; value: string }) => tag.tag !== '' || tag.value !== ''
        ).length > 0 // tag yoki value bo'sh bo'lmasligi kerak // faqat bo'sh emas elementlar qolsa
          ? get(filterFields, 'tags').filter(
              (tag: { tag: string; value: string }) => tag.tag !== '' || tag.value !== ''
            ) // filtrlash
          : null // agar bo'sh bo'lsa, null o'rnatiladi
    }),

    ...(get(filterFields, 'evaltype') && {
      evaltype: get(filterFields, 'evaltype')
    }),

    search: {
      ...(get(filterFields, 'name') && {
        name: get(filterFields, 'name')
      })
    },

    //pagination
    page: searchParams.get('page') ? searchParams.get('page') : 1,
    limit: searchParams.get('limit') ? searchParams.get('limit') : config.DEFAULT_PAGE_SIZE,

    // sort
    sortfield: searchParams.get('sortfield')
      ? JSON.parse(String(searchParams.get('sortfield')))
      : ['name'],
    sortorder: searchParams.get('sortorder')
      ? JSON.parse(String(searchParams.get('sortorder')))
      : ['ASC']
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['templates', paramsStrToObj(search)],
    queryFn: () => ApiService.AnyRequest(TemplateMethods.templateGetWithPagination, defaultFilters),
    select: (response) => {
      return {
        data: get(response, 'data', {}),
        pagination: get(response, 'pagination', {})
      };
    }
  });

  useEffect(() => {
    refetch();
  }, [search]);

  const methods = useForm<FilterFormData>({
    defaultValues: filterFields as Partial<FilterFormData>
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    reset(filterFields);
  }, [search]);

  const onReset = () => {
    setSearchParams((params) => {
      // Create a new URLSearchParams object to preserve only necessary parameters
      const preservedParams = new URLSearchParams();

      // Preserve the 'page' parameter if it exists
      if (params.has('page')) {
        preservedParams.set('page', String(params.get('page')));
      }

      // Preserve the 'limit' parameter or set it to the default value
      preservedParams.set('limit', params.get('limit') || String(config.DEFAULT_PAGE_SIZE));

      return preservedParams;
    });
    reset();
  };

  const onSubmit = async (values: FilterFormData): Promise<void> => {
    for (const [key, value] of Object.entries(values)) {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          searchParams.set(key, JSON.stringify(value));
        } else {
          searchParams.set(key, String(value));
        }
      }
    }
    searchParams.set('page', '1');
    setSearchParams(searchParams);
  };

  const DATA_COLUMNS = useTemplatesColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();
  const TOTAL_COUNT = get(data, 'pagination.total_count', 0);

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const footerElements = useFooterElements(selectedRowKeys, setSelectedRowKeys, refetch);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Templates', { ns: 'configuration' })}</CustomTitle>
            <Flex gap="middle">
              <FilterButton onClick={() => setFilterOpen(true)} />
              <ImportTemplates refetch={refetch} />
              <CreateButton label={t('Create template', { ns: 'configuration' })} />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomDataTable
            rowKey={'templateid'}
            columns={DATA_COLUMNS}
            dataSource={get(data, 'data', [])}
            loading={isLoading || isRefetching}
            pagination={{
              current: defaultFilters.page,
              pageSize: defaultFilters.limit,
              total: TOTAL_COUNT
            }}
            footerElements={footerElements}
            setSelectedRowKeys={setSelectedRowKeys}
            selectedRowKeys={selectedRowKeys}
          />
          <CustomFilterDrawer
            open={filterOpen}
            onClose={() => setFilterOpen(false)}
            onFinish={handleSubmit(onSubmit)}
            onReset={onReset}
            loading={isLoading}
            disabled={isLoading || isRefetching} width={600}>
            <FormProvider {...methods}>
              <FilterForm />
            </FormProvider>
          </CustomFilterDrawer>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default TemplatesPage;
