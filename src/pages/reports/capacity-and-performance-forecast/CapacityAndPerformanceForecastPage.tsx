import { yupResolver } from '@hookform/resolvers/yup';
import { Alert, Card, Col, Descriptions, Form, List, Row } from 'antd';
import ApiService from 'api/ApiService';
import { HostMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import useOptions from 'hooks/api/useOptions';
import { useState } from 'react';
import { Controller, FieldValues, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import styled from 'styled-components';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';

// Interfeyslar
interface Resource {
  current_usage: number;
  trend: string;
  growth_rate: number;
  forecast_30_days: number;
  forecast_60_days: number;
  forecast_90_days: number;
  capacity_remaining?: number;
  days_to_capacity?: number | null;
  total_space?: number;
  used_space?: number;
  free_space?: number;
  usage_percent?: number;
  days_to_full?: number | null;
  risk_level: string;
}

interface ForecastData {
  host_id: string;
  analysis_period_days: number;
  forecast_days: number;
  generated_at: string;
  forecast_date: string;
  cpu: Resource;
  ram: Resource;
  disk: Resource;
  recommendations: string[];
}

interface FormValues {
  host_id: string;
  forecast_days: number;
  analysis_period: number;
}

// Yup validatsiya sxemasi
const schema = yup.object().shape({
  host_id: yup.string().required('Please select a host'),
  forecast_days: yup
    .number()
    .typeError('Please enter forecast days')
    .min(1, 'Value must be at least 1')
    .required('Please enter forecast days'),
  analysis_period: yup
    .number()
    .typeError('Please enter analysis period')
    .min(1, 'Value must be at least 1')
    .required('Please enter analysis period')
});

const StyledPage = styled.div``;

const ResultCard = styled(Card)`
  margin-top: 24px;
`;
const RiskLevel = styled.span<{ level: string }>`
  color: ${({ level }) => (level === 'low' ? 'green' : level === 'medium' ? 'orange' : 'red')};
`;
const InfoAlert = styled(Alert)`
  margin-top: 24px;
`;

const CapacityAndPerformanceForecastPage: React.FC = () => {
  const { t } = useTranslation();
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({
    defaultValues: {
      host_id: '',
      forecast_days: 5,
      analysis_period: 100
    },
    resolver: yupResolver(schema)
  });
  const [submitTriggered, setSubmitTriggered] = useState(false);
  const [filters, setFilters] = useState<{
    output: string;
    host_id: string;
    forecast_days: number;
    analysis_period: number;
  } | null>(null);

  const { options: hostOptions, isLoading: isHostOptionsLoading } = useOptions({
    method: HostMethods.hostGet,
    params: { output: ['name', 'hostid'] },
    options: { label: 'name', value: 'hostid' }
  });

  const { data, isLoading, isError, isFetching } = useQuery<ForecastData>({
    queryKey: ['capacity-and-performance-forecast', filters],
    queryFn: () => ApiService.AnyRequest('chart.capacity_performance_forecast', filters!),
    enabled:
      submitTriggered &&
      !!filters?.host_id &&
      !!filters?.forecast_days &&
      !!filters?.analysis_period
  });

  const onSubmit = (data: FieldValues) => {
    setFilters({
      output: 'extend',
      host_id: data.host_id,
      forecast_days: data.forecast_days,
      analysis_period: data.analysis_period
    });
    setSubmitTriggered(true);
  };

  // Ma'lumotlarni formatlash funksiyasi
  const renderResourceDetails = (resource: Resource, title: string) => (
    <ResultCard title={t(title)}>
      <Descriptions column={2} bordered>
        <Descriptions.Item label={t('Current Usage')}>
          {resource.current_usage} {title === 'Disk' ? 'GB' : '%'}
        </Descriptions.Item>
        <Descriptions.Item label={t('Trend')}>{t(resource.trend)}</Descriptions.Item>
        <Descriptions.Item label={t('Growth Rate')}>{resource.growth_rate}%</Descriptions.Item>
        <Descriptions.Item label={t('Forecast 30 Days')}>
          {resource.forecast_30_days} {title === 'Disk' ? 'GB' : '%'}
        </Descriptions.Item>
        <Descriptions.Item label={t('Forecast 60 Days')}>
          {resource.forecast_60_days} {title === 'Disk' ? 'GB' : '%'}
        </Descriptions.Item>
        <Descriptions.Item label={t('Forecast 90 Days')}>
          {resource.forecast_90_days} {title === 'Disk' ? 'GB' : '%'}
        </Descriptions.Item>
        {title !== 'Disk' ? (
          <>
            <Descriptions.Item label={t('Capacity Remaining')}>
              {resource.capacity_remaining ?? 'N/A'}%
            </Descriptions.Item>
            <Descriptions.Item label={t('Days to Capacity')}>
              {resource.days_to_capacity ?? 'N/A'}
            </Descriptions.Item>
          </>
        ) : (
          <>
            <Descriptions.Item label={t('Total Space')}>
              {resource.total_space} GB
            </Descriptions.Item>
            <Descriptions.Item label={t('Used Space')}>{resource.used_space} GB</Descriptions.Item>
            <Descriptions.Item label={t('Free Space')}>{resource.free_space} GB</Descriptions.Item>
            <Descriptions.Item label={t('Usage Percent')}>
              {resource.usage_percent}%
            </Descriptions.Item>
            <Descriptions.Item label={t('Days to Full')}>
              {resource.days_to_full ?? 'N/A'}
            </Descriptions.Item>
          </>
        )}
        <Descriptions.Item label={t('Risk Level')}>
          <RiskLevel level={resource.risk_level}>{t(resource.risk_level)}</RiskLevel>
        </Descriptions.Item>
      </Descriptions>
    </ResultCard>
  );

  const BREADCRUMB_ITEMS = useListBreadcrumbItems();

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <CustomTitle>{t('Capacity & Performance Forecast')}</CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: 24 }}>
          <Form layout="vertical" name="create-form" onFinish={handleSubmit(onSubmit)}>
            <Row gutter={[20, 20]}>
              <Col span={24}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Select host')}
                      {...getValidationStatus(errors, 'host_id')}
                      required={false}>
                      <Controller
                        name="host_id"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={hostOptions}
                            showSearch={false}
                            loading={isHostOptionsLoading}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Forecast days')}
                      {...getValidationStatus(errors, 'forecast_days')}
                      required={false}>
                      <Controller
                        name="forecast_days"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Analysis Period')}
                      {...getValidationStatus(errors, 'analysis_period')}
                      required={false}>
                      <Controller
                        name="analysis_period"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6} style={{ display: 'flex', alignItems: 'end' }}>
                    <CustomButton type="primary" htmlType="submit" size="large" loading={isLoading}>
                      {t('Submit')}
                    </CustomButton>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Form>
        </Col>
        <Col span={24}>
          {submitTriggered && (isLoading || isFetching) ? (
            <InfoAlert message={t('Loading data...')} type="info" showIcon />
          ) : submitTriggered && isError ? (
            <InfoAlert message={t('Error loading data')} type="error" showIcon />
          ) : submitTriggered && data ? (
            <>
              <ResultCard title={t('General Information')}>
                <Descriptions column={2} bordered>
                  <Descriptions.Item label={t('Host ID')}>{data.host_id}</Descriptions.Item>
                  <Descriptions.Item label={t('Analysis Period')}>
                    {data.analysis_period_days} {t('days')}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('Forecast Days')}>
                    {data.forecast_days} {t('days')}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('Generated At')}>
                    {data.generated_at}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('Forecast Date')}>
                    {data.forecast_date}
                  </Descriptions.Item>
                </Descriptions>
              </ResultCard>
              {renderResourceDetails(data.cpu, 'CPU')}
              {renderResourceDetails(data.ram, 'RAM')}
              {renderResourceDetails(data.disk, 'Disk')}
              <ResultCard title={t('Recommendations')}>
                <List
                  dataSource={data.recommendations}
                  renderItem={(item) => <List.Item>{t(item)}</List.Item>}
                />
              </ResultCard>
            </>
          ) : (
            <InfoAlert
              message={t('Please select host and enter parameters to view results')}
              type="info"
              showIcon
            />
          )}
        </Col>
      </Row>
    </StyledPage>
  );
};

export default CapacityAndPerformanceForecastPage;
