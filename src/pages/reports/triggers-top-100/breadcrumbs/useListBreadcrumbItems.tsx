import { RiFileChartFill } from '@remixicon/react';
import { useTranslation } from 'react-i18next';

export const useListBreadcrumbItems = () => {
  const { t } = useTranslation();

  return [
    {
      title: (
        <>
          <RiFileChartFill />
          <span>{t('Reports', { ns: 'reports' })}</span>
        </>
      )
    },
    {
      title: <>{t('Triggers top 100', { ns: 'reports' })}</>
    }
  ];
};
