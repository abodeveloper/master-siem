import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { useTranslation } from 'react-i18next';

const DashboardPage = () => {
  const { t } = useTranslation();

  return (
    <div>
      <CustomTitle>Dashboard Page</CustomTitle>
    </div>
  );
};

export default DashboardPage;
