import { RiDashboard3Fill } from '@remixicon/react';
import { Card, Col, Flex, Form, Image, Row, Typography } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomFilterDrawer from 'components/molecules/custom-filter-drawer/CustomFilterDrawer';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useLocation, useSearchParams } from 'react-router-dom';
import { getValidationStatus, paramsStrToObj } from 'utils/helper';
import { StyledPage } from './page.styles';

const { Title } = Typography;

type FormData = {
  imagetype: string;
};

const ImagesPage = () => {
  const { t } = useTranslation();
  const [filterOpen, setFilterOpen] = useState(false);

  const placeholderData = useMemo(() => {
    return Array.from({ length: 10 }).map(() => ({}));
  }, []);

  const BREADCRUMB_ITEMS = [
    {
      title: (
        <>
          <RiDashboard3Fill />
          <span>Administration</span>
        </>
      )
    },
    {
      title: <>Images</>
    }
  ];

  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const filterFields = {
    imagetype: searchParams.get('imagetype') ? searchParams.get('imagetype') : 1
  };

  const defaultFilters = {
    output: 'extend',
    select_image: true,
    filter: {
      ...(get(filterFields, 'imagetype') && {
        imagetype: get(filterFields, 'imagetype')
      })
    }
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['images', paramsStrToObj(search)],
    queryFn: () => ApiService.AnyRequest('image.get', defaultFilters),
    select: (response) => {
      return {
        data: response
      };
    }
  });

  useEffect(() => {
    refetch();
  }, [search]);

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
          searchParams.set(key, String(value));
        }
      }
    }
    setSearchParams(searchParams);
  };

  useEffect(() => {}, [JSON.stringify(watch)]);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Images', { ns: 'common' })}</CustomTitle>
            <Flex gap="middle">
              <CustomButton type="default" size="large" onClick={() => setFilterOpen(true)}>
                Filter
              </CustomButton>
              <CustomButton type="primary" size="large" onClick={() => setFilterOpen(true)}>
                Create Icon
              </CustomButton>
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '34px' }}>
          <Image.PreviewGroup
            preview={{
              onChange: (current, prev) =>
                console.log(`current index: ${current}, prev index: ${prev}`)
            }}>
            <Row gutter={[20, 20]}>
              {/* {get(data, 'data', [])?.map((item: any, index: number) => (
                <Col span={4}>
                  <Card
                    loading={isLoading}
                    style={{
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column'
                    }}>
                    <Image src={`data:image/png;base64,${item.image}`} />
                    <Title level={5}>{item.name}</Title>
                  </Card>
                </Col>
              ))} */}
            </Row>
          </Image.PreviewGroup>
          <CustomFilterDrawer
            open={filterOpen}
            onClose={() => setFilterOpen(false)}
            onFinish={handleSubmit(onSubmit)}
            onReset={onReset}
            loading={isLoading}
            disabled={isLoading || isRefetching}>
            <Row gutter={[16, 16]}>
              <Col span={24}>
                <Form.Item
                  label="Image type"
                  {...getValidationStatus(errors, 'imagetype')}
                  required={false}>
                  <Controller
                    name="imagetype"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={[
                          { label: 'Icon', value: 1 },
                          { label: 'Backgorund image', value: 2 }
                        ]}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
            </Row>
          </CustomFilterDrawer>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default ImagesPage;
