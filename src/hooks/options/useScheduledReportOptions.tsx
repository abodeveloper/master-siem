import { useTranslation } from 'react-i18next';

const useScheduledReportOptions = () => {
  const { t } = useTranslation();

  const PERIOD_OPTONS = [
    { value: '0', label: t('Previous day') },
    { value: '1', label: t('Previous week') },
    { value: '2', label: t('Previous month') },
    { value: '3', label: t('Previous year') }
  ];

  const CYCLE_OPTIONS = [
    { value: '0', label: t('Daily') },
    { value: '1', label: t('Weekly') },
    { value: '2', label: t('Monthly') },
    { value: '4', label: t('Yearly') }
  ];

  const WEEK_OPTIONS = [
    { value: 1 << 0, label: t('Monday') },
    { value: 1 << 1, label: t('Tuesday') },
    { value: 1 << 2, label: t('Wednesday') },
    { value: 1 << 3, label: t('Thursday') },
    { value: 1 << 4, label: t('Friday') },
    { value: 1 << 5, label: t('Saturday') },
    { value: 1 << 6, label: t('Sunday') }
  ];

  return {
    PERIOD_OPTONS,
    CYCLE_OPTIONS,
    WEEK_OPTIONS
  };
};

export default useScheduledReportOptions;
