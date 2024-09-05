import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import { UserMethods } from 'api/Methods';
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
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import useFooterElements from './useFooterElements';
import { useUsersColumns } from './useUsersColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  roleid: string[];
  usrgrpids: string[];
  username: string;
  name: string;
  surname: string;
};

const UsersPage = () => {
  const { t } = useTranslation();
  const [filterOpen, setFilterOpen] = useState(false);
  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const filterFields = {
    name: searchParams.get('name') || '',
    username: searchParams.get('ip') || '',
    surname: searchParams.get('dns') || '',
    usrgrpids: searchParams.get('usrgrpids')
      ? JSON.parse(String(searchParams.get('usrgrpids')))
      : null,
    roleid: searchParams.get('roleid') ? JSON.parse(String(searchParams.get('roleid'))) : null
  };

  const defaultFilters = {
    output: 'extend',
    selectRole: 'extend',
    selectUsrgrps: 'extend',
    selectMedias: 'extend',
    selectMediatypes: 'extend',
    getAccess: 'extend',

    //filters

    ...(get(filterFields, 'usrgrpids') && {
      usrgrpids: isEmpty(get(filterFields, 'usrgrpids')) ? null : get(filterFields, 'usrgrpids')
    }),

    search: {
      ...(get(filterFields, 'name') && {
        name: get(filterFields, 'name')
      }),
      ...(get(filterFields, 'surname') && {
        surname: get(filterFields, 'surname')
      }),
      ...(get(filterFields, 'username') && {
        username: get(filterFields, 'username')
      })
    },

    filter: {
      ...(get(filterFields, 'roleid') && {
        roleid: isEmpty(get(filterFields, 'roleid')) ? null : get(filterFields, 'roleid')
      })
    },

    //pagination
    page: searchParams.get('page') ? searchParams.get('page') : 1,
    limit: searchParams.get('limit') ? searchParams.get('limit') : config.DEFAULT_PAGE_SIZE,

    // sort
    sortfield: searchParams.get('sortfield')
      ? JSON.parse(String(searchParams.get('sortfield')))
      : ['username'],
    sortorder: searchParams.get('sortorder')
      ? JSON.parse(String(searchParams.get('sortorder')))
      : ['DESC']
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['users', paramsStrToObj(search)],
    queryFn: () => ApiService.AnyRequest(UserMethods.userGetWithPagination, defaultFilters),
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

  const DATA_COLUMNS = useUsersColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();
  const TOTAL_COUNT = get(data, 'pagination.total_count', 0);

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const footerElements = useFooterElements(selectedRowKeys, setSelectedRowKeys, refetch);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Users', { ns: 'administration' })}</CustomTitle>
            <Flex gap="middle">
              <FilterButton onClick={() => setFilterOpen(true)} />
              <CreateButton label={t('Create user', { ns: 'administration' })} />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomDataTable
            rowKey={'userid'}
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
            disabled={isLoading || isRefetching}>
            <FormProvider {...methods}>
              <FilterForm />
            </FormProvider>
          </CustomFilterDrawer>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default UsersPage;
