import { useTranslation } from 'react-i18next';

type SeverityOption = {
  label: string;
  text: string;
  value: string;
};

const useSeverity = (): SeverityOption[] => {
  const { t } = useTranslation();
  return [
    {
      label: t('Not classfield'),
      text: t('Not classfield'),
      value: '0'
    },
    {
      label: t('Warning'),
      text: t('Warning'),
      value: '2'
    },
    {
      label: t('High'),
      text: t('High'),
      value: '4'
    },
    {
      label: t('Information'),
      text: t('Information'),
      value: '1'
    },
    {
      label: t('Average'),
      text: t('Average'),
      value: '3'
    },
    {
      label: t('Disaster'),
      text: t('Disaster'),
      value: '5'
    }
  ];
};

export default useSeverity;
