import { Trans, useTranslation } from 'react-i18next';

const DashboardPage = () => {
  const { t } = useTranslation();

  return <div>{t('Dashboard page', { ns: 'monitoring' })}</div>;
};

export default DashboardPage;
