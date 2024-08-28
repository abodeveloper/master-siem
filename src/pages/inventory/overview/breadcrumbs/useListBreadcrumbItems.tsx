import { RiDashboard3Fill } from '@remixicon/react';
import { useTranslation } from 'react-i18next';

export const useListBreadcrumbItems = () => {
  const { t } = useTranslation();

  return [
    {
      title: (
        <>
          <RiDashboard3Fill />
          <span>{t('Inventory', { ns: 'inventory' })}</span>
        </>
      )
    },
    {
      title: <>{t('Overview', { ns: 'inventory' })}</>
    }
  ];
};
