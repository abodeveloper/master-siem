import { useTranslation } from 'react-i18next';

const useScheduledReportOptions = () => {
  const { t } = useTranslation();

  const PERIOD_OPTONS = [
    { value: '0', label: t('Previous day', { ns: 'reports' }) },
    { value: '1', label: t('Previous week', { ns: 'reports' }) },
    { value: '2', label: t('Previous month', { ns: 'reports' }) },
    { value: '3', label: t('Previous year', { ns: 'reports' }) }
  ];

  const CYCLE_OPTIONS = [
    { value: '0', label: t('Daily', { ns: 'reports' }) },
    { value: '1', label: t('Weekly', { ns: 'reports' }) },
    { value: '2', label: t('Monthly', { ns: 'reports' }) },
    { value: '4', label: t('Yearly', { ns: 'reports' }) }
  ];

  const WEEK_OPTIONS = [
    { value: 1 << 0, label: t('Monday', { ns: 'reports' }) },
    { value: 1 << 1, label: t('Tuesday', { ns: 'reports' }) },
    { value: 1 << 2, label: t('Wednesday', { ns: 'reports' }) },
    { value: 1 << 3, label: t('Thursday', { ns: 'reports' }) },
    { value: 1 << 4, label: t('Friday', { ns: 'reports' }) },
    { value: 1 << 5, label: t('Saturday', { ns: 'reports' }) },
    { value: 1 << 6, label: t('Sunday', { ns: 'reports' }) }
  ];

  return {
    PERIOD_OPTONS,
    CYCLE_OPTIONS,
    WEEK_OPTIONS
  };
};

export default useScheduledReportOptions;
