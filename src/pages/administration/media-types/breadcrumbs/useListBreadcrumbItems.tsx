import { RiAdminFill, RiDashboard3Fill } from '@remixicon/react';
import { useTranslation } from 'react-i18next';

export const useListBreadcrumbItems = () => {
  const { t } = useTranslation();

  return [
    {
      title: (
        <>
          <RiAdminFill />
          <span>{t('Administration', { ns: 'common' })}</span>
        </>
      )
    },
    {
      title: <>{t('Media types', { ns: 'common' })}</>
    }
  ];
};
