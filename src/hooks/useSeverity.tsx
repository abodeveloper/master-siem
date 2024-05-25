import { useTranslation } from 'react-i18next';

type SeverityOption = {
  label: string;
  value: number;
};

const useSeverity = (): SeverityOption[] => {
  const { t } = useTranslation();
  return [
    {
      label: t('Not classfield'),
      value: 0
    },
    {
      label: t('Warning'),
      value: 2
    },
    {
      label: t('High'),
      value: 4
    },
    {
      label: t('Information'),
      value: 1
    },
    {
      label: t('Average'),
      value: 3
    },
    {
      label: t('Disaster'),
      value: 5
    }
  ];
};

export default useSeverity;
