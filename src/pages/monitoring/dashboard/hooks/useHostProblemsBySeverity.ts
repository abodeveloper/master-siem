import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { get } from 'lodash';

import useOptions from 'hooks/api/useOptions';
import useSettingsStore from 'store/useSettingsStore';
import { ProblemSevertyEnum } from 'enums/problem-severity.enum';

// Rangni tozalovchi funksiya (# qo‘shadi agar kerak bo‘lsa)
const sanitizeColor = (hex?: string) => {
  if (!hex) return '#000000';
  return hex.startsWith('#') ? hex : `#${hex}`;
};

// Severity bo‘yicha rang olish funksiyasi
const getSeverityColor = (severity: string, settings: any): string => {
  switch (Number(severity)) {
    case ProblemSevertyEnum.NotClassfield:
      return sanitizeColor(settings?.severity_color_0);
    case ProblemSevertyEnum.Information:
      return sanitizeColor(settings?.severity_color_1);
    case ProblemSevertyEnum.Warning:
      return sanitizeColor(settings?.severity_color_2);
    case ProblemSevertyEnum.Average:
      return sanitizeColor(settings?.severity_color_3);
    case ProblemSevertyEnum.High:
      return sanitizeColor(settings?.severity_color_4);
    case ProblemSevertyEnum.Disaster:
      return sanitizeColor(settings?.severity_color_5);
    default:
      return '#000000';
  }
};

// Asosiy hook
const useHostProblemsBySeverity = () => {
  const { t } = useTranslation();
  const { settings } = useSettingsStore();

  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'chart.host_problems_by_severity',
    params: {}
  });

  // Muammo sonini olish yordamchi funksiyasi
  const getCount = (name: string, arr: any[]) => {
    const findItem = arr.find((item) => item.name === name);
    return Number(get(findItem, 'cnt', 0));
  };

  // Tayyorlangan chart ma’lumotlari
  const preparedData = useMemo(() => {
    if (!isSuccess || !data) return [];

    return [
      {
        name: t('Not classfield'),
        count: getCount('not_classfield', data),
        color: getSeverityColor('0', settings)
      },
      {
        name: t('Information'),
        count: getCount('information', data),
        color: getSeverityColor('1', settings)
      },
      {
        name: t('Warning'),
        count: getCount('warning', data),
        color: getSeverityColor('2', settings)
      },
      {
        name: t('Average'),
        count: getCount('average', data),
        color: getSeverityColor('3', settings)
      },
      {
        name: t('High'),
        count: getCount('high', data),
        color: getSeverityColor('4', settings)
      },
      {
        name: t('Disaster'),
        count: getCount('disaster', data),
        color: getSeverityColor('5', settings)
      }
    ];
  }, [isSuccess, data, t, settings]);

  return {
    data: preparedData,
    isSuccess,
    isLoading
  };
};

export default useHostProblemsBySeverity;
