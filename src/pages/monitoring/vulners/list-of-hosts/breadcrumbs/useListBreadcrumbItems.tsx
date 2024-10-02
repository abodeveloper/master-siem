import { RiDashboard3Fill } from '@remixicon/react';
import { useTranslation } from 'react-i18next';

export const useListBreadcrumbItems = () => {
  const { t } = useTranslation();

  return [
    {
      title: (
        <>
          <RiDashboard3Fill />
          <span>{t('Monitoring', { ns: 'common' })}</span>
        </>
      )
    },
    {
      title: <>{t('Vulners', { ns: 'common' })}</>
    },
    {
      title: <>{t('Vulner hosts', { ns: 'common' })}</>
    }
  ];
};
