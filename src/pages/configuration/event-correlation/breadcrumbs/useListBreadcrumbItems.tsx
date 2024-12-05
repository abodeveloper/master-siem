import { RiSettings6Fill } from '@remixicon/react';
import { useTranslation } from 'react-i18next';

export const useListBreadcrumbItems = () => {
  const { t } = useTranslation();

  return [
    {
      title: (
        <>
          <RiSettings6Fill />
          <span>{t('Configuration', { ns: 'common' })}</span>
        </>
      )
    },
    {
      title: <>{t('Event correlation', { ns: 'common' })}</>
    }
  ];
};
