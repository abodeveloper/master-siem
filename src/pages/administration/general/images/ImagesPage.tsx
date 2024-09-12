import { Card, Col, Flex, Image, Row, Skeleton, Typography } from 'antd';
import ApiService from 'api/ApiService';
import { ImageMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CreateButton from 'components/molecules/create-button/CreateButton';
import CustomFilterDrawer from 'components/molecules/custom-filter-drawer/CustomFilterDrawer';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FilterButton from 'components/molecules/filter-button/FilterButton';
import { get } from 'lodash';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { NavLink, useLocation, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { paramsStrToObj } from 'utils/helper';
import FilterForm from './_components/FilterForm';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';

const StyledPage = styled.div``;

type FilterFormData = {
  imagetype: string;
};

const ImagesPage = () => {
  const { t } = useTranslation();
  const [filterOpen, setFilterOpen] = useState(false);
  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const filterFields = {
    imagetype: searchParams.get('imagetype') ? searchParams.get('imagetype') : '1'
  };

  const defaultFilters = {
    output: 'extend',
    select_image: true,
    sortfield: 'name',
    sortorder: 'ASC',

    filter: {
      ...(get(filterFields, 'imagetype') && {
        imagetype: get(filterFields, 'imagetype')
      })
    }
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['images', paramsStrToObj(search)],
    queryFn: () => ApiService.AnyRequest(ImageMethods.imageGet, defaultFilters),
    select: (response) => {
      return {
        data: response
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
    setSearchParams(new URLSearchParams());
    reset();
  };

  const onSubmit = async (values: FilterFormData): Promise<void> => {
    for (const [key, value] of Object.entries(values)) {
      if (value !== undefined && value !== null) {
        searchParams.set(key, String(value));
      }
    }
    setSearchParams(searchParams);
  };

  const BREADCRUMB_ITEMS = useListBreadcrumbItems();

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Images', { ns: 'administration' })}</CustomTitle>
            <Flex gap="middle">
              <FilterButton onClick={() => setFilterOpen(true)} />
              <CreateButton label={t('Create icon', { ns: 'administration' })} />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <Image.PreviewGroup
            preview={{
              onChange: (current, prev) =>
                console.log(`current index: ${current}, prev index: ${prev}`)
            }}>
            <Row gutter={[20, 20]}>
              {isLoading
                ? Array.from({ length: 12 }).map((_, index) => (
                    <Col span={4} key={index}>
                      <Card
                        style={{
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexDirection: 'column'
                        }}>
                        <Skeleton.Image active />
                        <Skeleton title={false} active />
                      </Card>
                    </Col>
                  ))
                : Array.isArray(get(data, 'data', [])) &&
                  get(data, 'data', []).map((item: any, index: number) => (
                    <Col span={4} key={index}>
                      <Card
                        style={{
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexDirection: 'column'
                        }}>
                        <Image src={`data:image/png;base64,${item.image}`} />
                        <Typography.Title level={5}>
                          <NavLink to={`/administration/general/images/update/${item.imageid}`}>
                            {item.name}
                          </NavLink>
                        </Typography.Title>
                      </Card>
                    </Col>
                  ))}
            </Row>
          </Image.PreviewGroup>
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

export default ImagesPage;
