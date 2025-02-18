import { Col, Flex, Row, Tabs } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import styled from 'styled-components';
import { handleSuccessNotification } from 'utils/helper';
import DatabaseBackupList from './_components/DatabaseBackupList';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import ScheduledDatabaseBackup from './scheduled-database-backup/ScheduledDatabaseBackup';

const StyledPage = styled.div``;

const BackupPage = () => {
  const { t } = useTranslation();

  const BREADCRUMB_ITEMS = useListBreadcrumbItems();

  const backupMake = useMutation({
    mutationFn: () => ApiService.AnyRequest('backup-database.make', {}),
    onSuccess: async () => {
      handleSuccessNotification(t('Backup completed successfully !') as string);
    },
    onError: (error: unknown) => {
      console.error(error);
    }
  });

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Backup', { ns: 'monitoring' })}</CustomTitle>
        </Col>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
            <CustomButton
              type="primary"
              size="large"
              onClick={() => backupMake.mutate()}
              disabled={backupMake.isLoading}
              loading={backupMake.isLoading}>
              {t('Backup now')}
            </CustomButton>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomTabs>
            <Tabs.TabPane tab={t('Scheduled database backup', { ns: 'configuration' })} key="1">
              <ScheduledDatabaseBackup />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Database backup list', { ns: 'configuration' })} key="2">
              <DatabaseBackupList />
            </Tabs.TabPane>
          </CustomTabs>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default BackupPage;
