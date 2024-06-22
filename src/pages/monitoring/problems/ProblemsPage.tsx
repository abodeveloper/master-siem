import { RiDashboard3Fill } from '@remixicon/react';
import { Col, Flex, Form, Row } from 'antd';
import ApiService from 'api/ApiService';
import { ProblemMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/Atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomButton from 'components/Atoms/custom-button/CustomButton';
import CustomAutoComplete from 'components/form-elements/CustomAutoComplete';
import CustomCheckboxGroup from 'components/form-elements/CustomCheckboxGroup';
import CustomRadioButtons from 'components/form-elements/CustomRadioButtons';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomFilterDrawer from 'components/molecules/custom-filter-drawer/CustomFilterDrawer';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import useHostGroups from 'hooks/api/useHostGroups';
import useSeverity from 'hooks/useSeverity';
import { get, isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import { useLocation, useSearchParams } from 'react-router-dom';
import { paramsStrToObj } from 'utils/helper';
import { StyledPage } from './page.styles';
import { PROBLEMS_COLUMNS } from './problems.columns';
import { useTranslation } from 'react-i18next';

const ProblemsPage = () => {
  const { t } = useTranslation();

  const [filterOpen, setFilterOpen] = useState(false);

  const BREADCRUMB_ITEMS = [
    {
      title: (
        <>
          <RiDashboard3Fill />
          <span>Dashboard</span>
        </>
      )
    },
    {
      title: <>Problems</>
    }
  ];

  const { search } = useLocation();

  const [searchParams, setSearchParams] = useSearchParams();

  const filterFields = {
    severities: searchParams.get('severities')
      ? JSON.parse(String(searchParams.get('severities')))
      : [],
    groupids: searchParams.get('groupids') ? JSON.parse(String(searchParams.get('groupids'))) : [],
    tags: searchParams.get('tags') ? JSON.parse(String(searchParams.get('tags'))) : []
  };

  const defaultFilters = {
    output: 'extend',
    selectTags: 'extend',
    selectInheritedTags: 'extend',

    // filters

    ...(get(filterFields, 'severities') && {
      severities: isEmpty(get(filterFields, 'severities')) ? null : get(filterFields, 'severities')
    }),

    ...(get(filterFields, 'groupids') && {
      groupids: isEmpty(get(filterFields, 'groupids')) ? null : get(filterFields, 'groupids')
    }),

    ...(get(filterFields, 'tags') && {
      tags: isEmpty(get(filterFields, 'tags')) ? null : get(filterFields, 'tags')
    })
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['problems', paramsStrToObj(search)],
    queryFn: () => ApiService.AnyRequest(ProblemMethods.problemGet, defaultFilters),
    select: (response) => {
      return {
        data: response
      };
    }
  });

  useEffect(() => {
    refetch();
  }, [search]);

  // filters

  const {
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    defaultValues: filterFields as Partial<FormData>
  });

  const onReset = () => {
    setSearchParams((params) => {
      params.forEach((value, key) => {
        params.set(key, '');
      });
      return params;
    });
    reset();
  };

  const onSubmit = async (values: FormData): Promise<void> => {
    for (const [key, value] of Object.entries(values)) {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          searchParams.set(key, JSON.stringify(value));
        } else {
          searchParams.set(key, value);
        }
      }
    }
    setSearchParams(searchParams);
  };

  const { hostGroupsOptions } = useHostGroups();

  const SEVERITY_OPTIONS = useSeverity();

  useEffect(() => {}, [JSON.stringify(watch)]);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <CustomTitle>{t('Problems', { ns: 'common' })}</CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '34px' }}>
          <Row gutter={[24, 24]}>
            <Col span={24}>
              <Form
                layout="vertical"
                name="login-form"
                size="small"
                onFinish={handleSubmit(onSubmit)}>
                <Row gutter={[16, 16]}>
                  <Col span={4}>
                    <CustomAutoComplete
                      mode={'multiple'}
                      options={hostGroupsOptions}
                      label="Host groups"
                      name="groupids"
                      control={control}
                      errors={errors}
                      required={false}
                      onChange={(value: any) => {
                        searchParams.set('groupids', JSON.stringify(value));
                        setSearchParams(searchParams);
                      }}
                    />
                  </Col>
                  <Col span={6}>
                    <CustomCheckboxGroup
                      options={SEVERITY_OPTIONS}
                      label="Severity"
                      name="severities"
                      control={control}
                      errors={errors}
                      required={false}
                      onChange={(value: any) => {
                        searchParams.set('severities', JSON.stringify(value));
                        setSearchParams(searchParams);
                      }}
                    />
                  </Col>
                  <Col span={4} offset={10}>
                    <Flex align="end" justify="end" style={{ height: '100%' }}>
                      <CustomButton
                        type="primary"
                        size="middle"
                        onClick={() => setFilterOpen(true)}>
                        ADVANCED FILTER
                      </CustomButton>
                    </Flex>
                  </Col>
                </Row>
              </Form>
            </Col>
            <Col span={24}>
              <CustomDataTable
                rowKey={'eventid'}
                columns={PROBLEMS_COLUMNS}
                data={get(data, 'data', [])}
                loading={isLoading || isRefetching}
              />
            </Col>
          </Row>
          <CustomFilterDrawer
            open={filterOpen}
            onClose={() => setFilterOpen(false)}
            onFinish={handleSubmit(onSubmit)}
            onReset={onReset}
            loading={isLoading}
            disabled={isLoading || isRefetching}>
            <Row gutter={[16, 16]}>
              <Col span={24}>
                <CustomRadioButtons
                  options={[
                    {
                      label: 'Recent problems',
                      value: -1
                    },
                    {
                      label: 'Problems',
                      value: 0
                    },
                    {
                      label: 'History',
                      value: 1
                    }
                  ]}
                  label="Show"
                  name="status"
                  control={control}
                  errors={errors}
                  required={false}
                />
              </Col>
              <Col span={24}>
                <CustomAutoComplete
                  mode={'multiple'}
                  options={hostGroupsOptions}
                  label="Host groups"
                  name="groupids"
                  control={control}
                  errors={errors}
                  required={false}
                />
              </Col>
              <Col span={24}>
                <CustomCheckboxGroup
                  options={SEVERITY_OPTIONS}
                  label="Severity"
                  name="severities"
                  control={control}
                  errors={errors}
                  required={false}
                />
              </Col>
            </Row>
          </CustomFilterDrawer>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default ProblemsPage;
