import { useTranslation } from 'react-i18next';
import { ProblemSevertyEnum } from 'enums/problem-severity.enum';
import useSettingsStore from 'store/useSettingsStore';

interface FormatSeverityProps {
  severity: string;
}

const useSeverityInfo = ({ severity }: FormatSeverityProps) => {
  const { settings } = useSettingsStore();
  const { t } = useTranslation();

  let name = '';
  let color = '';

  switch (Number(severity)) {
    case ProblemSevertyEnum.NotClassfield:
      name = t('Not Classfield');
      color = settings.severity_color_0;
      break;
    case ProblemSevertyEnum.Information:
      name = t('Information');
      color = settings.severity_color_1;
      break;
    case ProblemSevertyEnum.Warning:
      name = t('Warning');
      color = settings.severity_color_2;
      break;
    case ProblemSevertyEnum.Average:
      name = t('Average');
      color = settings.severity_color_3;
      break;
    case ProblemSevertyEnum.High:
      name = t('High');
      color = settings.severity_color_4;
      break;
    case ProblemSevertyEnum.Disaster:
      name = t('Disaster');
      color = settings.severity_color_5;
      break;
    default:
      name = 'Unknown';
      color = '#000000';
      break;
  }

  return { severityName: name, severityColor: `#${color}` };
};

export default useSeverityInfo;
