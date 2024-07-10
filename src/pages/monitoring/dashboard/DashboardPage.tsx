import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { useTranslation } from 'react-i18next';

const DashboardPage = () => {
  const { t } = useTranslation('monitoring');

  return (
    <div>
      <CustomTitle>{t('Dashboard Page')}</CustomTitle>
    </div>
  );
};

export default DashboardPage;
