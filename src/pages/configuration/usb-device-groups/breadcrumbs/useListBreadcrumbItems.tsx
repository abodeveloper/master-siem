import { RiSettings6Fill } from '@remixicon/react';
import { useTranslation } from 'react-i18next';

export const useListBreadcrumbItems = () => {
  const { t } = useTranslation();

  return [
    {
      title: (
        <>
          <RiSettings6Fill />
          <span>{t('Configuration')}</span>
        </>
      )
    },
    {
      title: <>{t('USB device groups')}</>
    }
  ];
};
