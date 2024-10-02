import { Col, Row, Tabs } from 'antd';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import DatabaseBackupList from './_components/DatabaseBackupList';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import ScheduledDatabaseBackup from './scheduled-database-backup/ScheduledDatabaseBackup';

const StyledPage = styled.div``;

const BackupPage = () => {
  const { t } = useTranslation();

  const BREADCRUMB_ITEMS = useListBreadcrumbItems();

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Backup', { ns: 'configuration' })}</CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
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
