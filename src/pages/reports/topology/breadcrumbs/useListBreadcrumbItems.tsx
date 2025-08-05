import { RiFileChartFill } from '@remixicon/react';
import { useTranslation } from 'react-i18next';

export const useListBreadcrumbItems = () => {
  const { t } = useTranslation();

  return [
    {
      title: (
        <>
          <RiFileChartFill />
          <span>{t('Reports', { ns: 'common' })}</span>
        </>
      )
    },
    {
      title: <>{t('Risk Heat Map', { ns: 'common' })}</>
    }
  ];
};
