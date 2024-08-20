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

  return {
    PERIOD_OPTONS,
    CYCLE_OPTIONS
  };
};

export default useScheduledReportOptions;
