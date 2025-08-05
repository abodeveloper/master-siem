import { RiSettings6Fill } from '@remixicon/react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

export const useListBreadcrumbItems = () => {
  const { t } = useTranslation();
  const { eventsource } = useParams();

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
      title: (
        <>
          {eventsource == '0'
            ? t('Trigger actions')
            : eventsource == '1'
              ? t('Discovery actions')
              : eventsource == '2'
                ? t('Autoregistration actions')
                : eventsource == '3'
                  ? t('Internal actions')
                  : ''}
        </>
      )
    }
  ];
};
