import { RiAdminFill } from '@remixicon/react';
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
      title: <>{t('User roles', { ns: 'common' })}</>
    }
  ];
};
