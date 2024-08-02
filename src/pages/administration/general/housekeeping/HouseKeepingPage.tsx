import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { HouseKeepingMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import {
  HouseKeepingFormInterface,
  HouseKeepingInterface
} from 'interfaces/api/housekeeping.interface';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import UpdateForm from './forms/UpdateForm';

export function prepareSettingsForEditDto(item: HouseKeepingInterface) {
  return {
    hk_audit: get(item, 'hk_audit', ''),
    hk_events_autoreg: get(item, 'hk_events_autoreg', ''),
    hk_events_discovery: get(item, 'hk_events_discovery', ''),
    hk_events_internal: get(item, 'hk_events_internal', ''),
    hk_events_service: get(item, 'hk_events_service', ''),
    hk_events_trigger: get(item, 'hk_events_trigger', ''),
    hk_history: get(item, 'hk_history', ''),
    hk_services: get(item, 'hk_services', ''),
    hk_sessions: get(item, 'hk_sessions', ''),
    hk_trends: get(item, 'hk_trends', ''),

    hk_events_mode: get(item, 'hk_events_mode', '') === '1' ? true : false,
    hk_services_mode: get(item, 'hk_services_mode', '') === '1' ? true : false,
    hk_audit_mode: get(item, 'hk_audit_mode', '') === '1' ? true : false,
    hk_sessions_mode: get(item, 'hk_sessions_mode', '') === '1' ? true : false,
    hk_history_mode: get(item, 'hk_history_mode', '') === '1' ? true : false,
    hk_trends_mode: get(item, 'hk_trends_mode', '') === '1' ? true : false,

    hk_history_global: get(item, 'hk_history_global', '') === '1' ? true : false,
    hk_trends_global: get(item, 'hk_trends_global', '') === '1' ? true : false
  };
}

const StyledPage = styled.div``;

const HouseKeepingPage = () => {
  const { t } = useTranslation();

  const { id } = useParams();

  const updateElementState = useQuery({
    queryKey: ['housekeeping', id],
    queryFn: () => ApiService.AnyRequest(HouseKeepingMethods.houseKeepingGet, { output: 'extend' }),
    select: (response) => {
      return response;
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: HouseKeepingFormInterface) =>
      ApiService.AnyRequest(HouseKeepingMethods.houseKeepingUpdate, { ...values }),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Updated !') as string);
      updateElementState.refetch();
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: HouseKeepingFormInterface) => {
    const { ...rest } = values;
    await mutationUpdate.mutateAsync(rest);
  };

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Housekeeping and Audit log', { ns: 'administration' })}</CustomTitle>
        </Col>
        <Col span={24}>
          <FormWrapper
            isError={updateElementState.isError}
            isLoading={updateElementState.isLoading}>
            <UpdateForm
              handleSubmit={handleSubmit}
              defaultValues={prepareSettingsForEditDto({ ...get(updateElementState, 'data', {}) })}
              actionLoading={mutationUpdate.isLoading}
            />
          </FormWrapper>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default HouseKeepingPage;
