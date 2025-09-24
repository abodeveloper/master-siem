import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import { SettingsFormInterface } from 'interfaces/api/settings.inferface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

export function prepareSettingsDto(item: SettingsFormInterface) {
  return {
    ...item,
    default_lang: get(item, 'default_lang', ''),
    default_theme: get(item, 'default_theme', ''),
    default_timezone: get(item, 'default_timezone', ''),
    work_period: get(item, 'work_period', ''),
    history_period: get(item, 'history_period', ''),
    period_default: get(item, 'period_default', ''),
    max_period: get(item, 'max_period', ''),

    server_check_interval: get(item, 'server_check_interval', '') === true ? '10' : '0',
    show_technical_errors: get(item, 'show_technical_errors', '') === true ? '1' : '0'
  };
}

const UpdateForm: React.FC<MainFormInterface<SettingsFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    work_period: yup.string().required('Field is required !'),
    history_period: yup.string().required('Field is required !'),
    period_default: yup.string().required('Field is required !'),
    max_period: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    default_lang: 'en_GB',
    default_theme: 'blue-theme',
    default_timezone: 'system',

    server_check_interval: '10',
    work_period: '1-5,09:00-18:00',
    show_technical_errors: '0',
    history_period: '24h',
    period_default: '1h',
    max_period: '2y',

    // ishlatilmagan
    search_limit: '1000',
    max_overview_table_size: '50',
    max_in_table: '50'

    // severity_color_0: '97AAB3',
    // severity_color_1: '7499FF',
    // severity_color_2: 'FFC859',
    // severity_color_3: 'FFA059',
    // severity_color_4: 'E97659',
    // severity_color_5: 'E45959',

    // severity_name_0: 'Not classified',
    // severity_name_1: 'Information',
    // severity_name_2: 'Warning',
    // severity_name_3: 'Average',
    // severity_name_4: 'High',
    // severity_name_5: 'Disaster'
  };

  const methods = useForm<SettingsFormInterface>({
    defaultValues: { ...defaultValues },
    resolver
  });

  const {
    reset,
    control,
    formState: { errors },
    handleSubmit: handleFormSubmit
  } = methods;

  const onSubmit: SubmitHandler<SettingsFormInterface> = (values) => {
    handleSubmit(prepareSettingsDto(values));
  };

  const onResetDefaults = () => {
    handleSubmit(mainDefaultValues);
  };

  useEffect(() => {
    reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);

  const THEME_TYPES = [
    {
      label: t('Light'),
      value: 'blue-theme'
    },
    {
      label: t('Dark'),
      value: 'dark-theme'
    }
  ];

  const LANG_TYPES = [
    {
      label: t('English'),
      value: 'en_US'
    },
    {
      label: t('Russian'),
      value: 'ru_RU'
    },
    {
      label: t('Uzbek'),
      value: 'bg_BG'
    }
  ];

  const rangePresets: { label: string; value: string }[] = [
    { label: t('Last 1 Hour'), value: '1h' },
    { label: t('Last 3 Hours'), value: '3h' },
    { label: t('Last 6 Hours'), value: '6h' },
    { label: t('Last 12 Hours'), value: '12h' },
    { label: t('Last 1 Day'), value: '1d' },
    { label: t('Last 2 Days'), value: '2d' },
    { label: t('Last 7 Days'), value: '7d' },
    { label: t('Last 30 Days'), value: '30d' },
    { label: t('Last 3 Months'), value: '3m' },
    { label: t('Last 6 Months'), value: '6m' },
    { label: t('Last 1 Year'), value: '1y' },
    { label: t('Last 2 Years'), value: '2y' },
    { label: t('Last 5 Minutes'), value: '5m' },
    { label: t('Last 15 Minutes'), value: '15m' },
    { label: t('Last 30 Minutes'), value: '30m' }
  ];

  const TIMEZONES = [
    { label: 'System', value: 'system' },
    { label: 'UTC (Coordinated Universal Time)', value: 'UTC' },
    { label: 'Africa/Abidjan (UTC+00:00)', value: 'Africa/Abidjan' },
    { label: 'Africa/Accra (UTC+00:00)', value: 'Africa/Accra' },
    { label: 'Africa/Addis_Ababa (UTC+03:00)', value: 'Africa/Addis_Ababa' },
    { label: 'Africa/Algiers (UTC+01:00)', value: 'Africa/Algiers' },
    { label: 'Africa/Asmara (UTC+03:00)', value: 'Africa/Asmara' },
    { label: 'Africa/Bamako (UTC+00:00)', value: 'Africa/Bamako' },
    { label: 'Africa/Bangui (UTC+01:00)', value: 'Africa/Bangui' },
    { label: 'Africa/Banjul (UTC+00:00)', value: 'Africa/Banjul' },
    { label: 'Africa/Bissau (UTC+00:00)', value: 'Africa/Bissau' },
    { label: 'Africa/Blantyre (UTC+02:00)', value: 'Africa/Blantyre' },
    { label: 'Africa/Brazzaville (UTC+01:00)', value: 'Africa/Brazzaville' },
    { label: 'Africa/Bujumbura (UTC+02:00)', value: 'Africa/Bujumbura' },
    { label: 'Africa/Cairo (UTC+02:00)', value: 'Africa/Cairo' },
    { label: 'Africa/Casablanca (UTC+01:00)', value: 'Africa/Casablanca' },
    { label: 'Africa/Ceuta (UTC+01:00)', value: 'Africa/Ceuta' },
    { label: 'Africa/Dar_es_Salaam (UTC+03:00)', value: 'Africa/Dar_es_Salaam' },
    { label: 'Africa/Djibouti (UTC+03:00)', value: 'Africa/Djibouti' },
    { label: 'Africa/Douala (UTC+01:00)', value: 'Africa/Douala' },
    { label: 'Africa/El_Aaiun (UTC+01:00)', value: 'Africa/El_Aaiun' },
    { label: 'Africa/Freetown (UTC+00:00)', value: 'Africa/Freetown' },
    { label: 'Africa/Gaborone (UTC+02:00)', value: 'Africa/Gaborone' },
    { label: 'Africa/Harare (UTC+02:00)', value: 'Africa/Harare' },
    { label: 'Africa/Johannesburg (UTC+02:00)', value: 'Africa/Johannesburg' },
    { label: 'Africa/Juba (UTC+02:00)', value: 'Africa/Juba' },
    { label: 'Africa/Kampala (UTC+03:00)', value: 'Africa/Kampala' },
    { label: 'Africa/Khartoum (UTC+02:00)', value: 'Africa/Khartoum' },
    { label: 'Africa/Kigali (UTC+02:00)', value: 'Africa/Kigali' },
    { label: 'Africa/Kinshasa (UTC+01:00)', value: 'Africa/Kinshasa' },
    { label: 'Africa/Lagos (UTC+01:00)', value: 'Africa/Lagos' },
    { label: 'Africa/Libreville (UTC+01:00)', value: 'Africa/Libreville' },
    { label: 'Africa/Lome (UTC+00:00)', value: 'Africa/Lome' },
    { label: 'Africa/Luanda (UTC+01:00)', value: 'Africa/Luanda' },
    { label: 'Africa/Lubumbashi (UTC+02:00)', value: 'Africa/Lubumbashi' },
    { label: 'Africa/Lusaka (UTC+02:00)', value: 'Africa/Lusaka' },
    { label: 'Africa/Malabo (UTC+01:00)', value: 'Africa/Malabo' },
    { label: 'Africa/Maputo (UTC+02:00)', value: 'Africa/Maputo' },
    { label: 'Africa/Maseru (UTC+02:00)', value: 'Africa/Maseru' },
    { label: 'Africa/Mbabane (UTC+02:00)', value: 'Africa/Mbabane' },
    { label: 'Africa/Mogadishu (UTC+03:00)', value: 'Africa/Mogadishu' },
    { label: 'Africa/Monrovia (UTC+00:00)', value: 'Africa/Monrovia' },
    { label: 'Africa/Nairobi (UTC+03:00)', value: 'Africa/Nairobi' },
    { label: 'Africa/Ndjamena (UTC+01:00)', value: 'Africa/Ndjamena' },
    { label: 'Africa/Niamey (UTC+01:00)', value: 'Africa/Niamey' },
    { label: 'Africa/Nouakchott (UTC+00:00)', value: 'Africa/Nouakchott' },
    { label: 'Africa/Ouagadougou (UTC+00:00)', value: 'Africa/Ouagadougou' },
    { label: 'Africa/Porto-Novo (UTC+01:00)', value: 'Africa/Porto-Novo' },
    { label: 'Africa/Sao_Tome (UTC+00:00)', value: 'Africa/Sao_Tome' },
    { label: 'Africa/Tripoli (UTC+02:00)', value: 'Africa/Tripoli' },
    { label: 'Africa/Tunis (UTC+01:00)', value: 'Africa/Tunis' },
    { label: 'Africa/Windhoek (UTC+02:00)', value: 'Africa/Windhoek' },
    { label: 'America/Adak (UTC-10:00)', value: 'America/Adak' },
    { label: 'America/Anchorage (UTC-09:00)', value: 'America/Anchorage' },
    { label: 'America/Anguilla (UTC-04:00)', value: 'America/Anguilla' },
    { label: 'America/Antigua (UTC-04:00)', value: 'America/Antigua' },
    { label: 'America/Araguaina (UTC-03:00)', value: 'America/Araguaina' },
    {
      label: 'America/Argentina/Buenos_Aires (UTC-03:00)',
      value: 'America/Argentina/Buenos_Aires'
    },
    { label: 'America/Asuncion (UTC-04:00)', value: 'America/Asuncion' },
    { label: 'America/Atikokan (UTC-05:00)', value: 'America/Atikokan' },
    { label: 'America/Bahia (UTC-03:00)', value: 'America/Bahia' },
    { label: 'America/Bahia_Banderas (UTC-06:00)', value: 'America/Bahia_Banderas' },
    { label: 'America/Barbados (UTC-04:00)', value: 'America/Barbados' },
    { label: 'America/Belem (UTC-03:00)', value: 'America/Belem' },
    { label: 'America/Belize (UTC-06:00)', value: 'America/Belize' },
    { label: 'America/Blanc-Sablon (UTC-04:00)', value: 'America/Blanc-Sablon' },
    { label: 'America/Bogota (UTC-05:00)', value: 'America/Bogota' },
    { label: 'America/Boise (UTC-07:00)', value: 'America/Boise' },
    { label: 'America/Cambridge_Bay (UTC-07:00)', value: 'America/Cambridge_Bay' },
    { label: 'America/Campo_Grande (UTC-04:00)', value: 'America/Campo_Grande' },
    { label: 'America/Cancun (UTC-05:00)', value: 'America/Cancun' },
    { label: 'America/Caracas (UTC-04:00)', value: 'America/Caracas' },
    { label: 'America/Cayenne (UTC-03:00)', value: 'America/Cayenne' },
    { label: 'America/Cayman (UTC-05:00)', value: 'America/Cayman' },
    { label: 'America/Chicago (UTC-06:00)', value: 'America/Chicago' },
    { label: 'America/Chihuahua (UTC-07:00)', value: 'America/Chihuahua' },
    { label: 'America/Costa_Rica (UTC-06:00)', value: 'America/Costa_Rica' },
    { label: 'America/Creston (UTC-07:00)', value: 'America/Creston' },
    { label: 'America/Cuiaba (UTC-04:00)', value: 'America/Cuiaba' },
    { label: 'America/Curacao (UTC-04:00)', value: 'America/Curacao' },
    { label: 'America/Danmarkshavn (UTC+00:00)', value: 'America/Danmarkshavn' },
    { label: 'America/Dawson (UTC-07:00)', value: 'America/Dawson' },
    { label: 'America/Dawson_Creek (UTC-07:00)', value: 'America/Dawson_Creek' },
    { label: 'America/Denver (UTC-07:00)', value: 'America/Denver' },
    { label: 'America/Detroit (UTC-05:00)', value: 'America/Detroit' },
    { label: 'America/Dominica (UTC-04:00)', value: 'America/Dominica' },
    { label: 'America/Edmonton (UTC-07:00)', value: 'America/Edmonton' },
    { label: 'America/Eirunepe (UTC-05:00)', value: 'America/Eirunepe' },
    { label: 'America/El_Salvador (UTC-06:00)', value: 'America/El_Salvador' },
    { label: 'America/Fort_Nelson (UTC-07:00)', value: 'America/Fort_Nelson' },
    { label: 'America/Fortaleza (UTC-03:00)', value: 'America/Fortaleza' },
    { label: 'America/Glace_Bay (UTC-04:00)', value: 'America/Glace_Bay' },
    { label: 'America/Godthab (UTC-03:00)', value: 'America/Godthab' },
    { label: 'America/Goose_Bay (UTC-04:00)', value: 'America/Goose_Bay' },
    { label: 'America/Grand_Turk (UTC-05:00)', value: 'America/Grand_Turk' },
    { label: 'America/Grenada (UTC-04:00)', value: 'America/Grenada' },
    { label: 'America/Guadeloupe (UTC-04:00)', value: 'America/Guadeloupe' },
    { label: 'America/Guatemala (UTC-06:00)', value: 'America/Guatemala' },
    { label: 'America/Guayaquil (UTC-05:00)', value: 'America/Guayaquil' },
    { label: 'America/Guyana (UTC-04:00)', value: 'America/Guyana' },
    { label: 'America/Halifax (UTC-04:00)', value: 'America/Halifax' },
    { label: 'America/Havana (UTC-05:00)', value: 'America/Havana' },
    { label: 'America/Hermosillo (UTC-07:00)', value: 'America/Hermosillo' },
    { label: 'America/Indiana/Indianapolis (UTC-05:00)', value: 'America/Indiana/Indianapolis' },
    { label: 'America/Indiana/Knox (UTC-06:00)', value: 'America/Indiana/Knox' },
    { label: 'America/Indiana/Marengo (UTC-05:00)', value: 'America/Indiana/Marengo' },
    { label: 'America/Indiana/Petersburg (UTC-05:00)', value: 'America/Indiana/Petersburg' },
    { label: 'America/Indiana/Tell_City (UTC-06:00)', value: 'America/Indiana/Tell_City' },
    { label: 'America/Indiana/Vevay (UTC-05:00)', value: 'America/Indiana/Vevay' },
    { label: 'America/Indiana/Vincennes (UTC-05:00)', value: 'America/Indiana/Vincennes' },
    { label: 'America/Indiana/Winamac (UTC-05:00)', value: 'America/Indiana/Winamac' },
    { label: 'America/Inuvik (UTC-07:00)', value: 'America/Inuvik' },
    { label: 'America/Iqaluit (UTC-05:00)', value: 'America/Iqaluit' },
    { label: 'America/Jamaica (UTC-05:00)', value: 'America/Jamaica' },
    { label: 'America/Juneau (UTC-09:00)', value: 'America/Juneau' },
    { label: 'America/Kentucky/Louisville (UTC-05:00)', value: 'America/Kentucky/Louisville' },
    { label: 'America/Kentucky/Monticello (UTC-05:00)', value: 'America/Kentucky/Monticello' },
    { label: 'America/Kralendijk (UTC-04:00)', value: 'America/Kralendijk' },
    { label: 'America/La_Paz (UTC-04:00)', value: 'America/La_Paz' },
    { label: 'America/Lima (UTC-05:00)', value: 'America/Lima' },
    { label: 'America/Los_Angeles (UTC-08:00)', value: 'America/Los_Angeles' },
    { label: 'America/Lower_Princes (UTC-04:00)', value: 'America/Lower_Princes' },
    { label: 'America/Maceio (UTC-03:00)', value: 'America/Maceio' },
    { label: 'America/Managua (UTC-06:00)', value: 'America/Managua' },
    { label: 'America/Manaus (UTC-04:00)', value: 'America/Manaus' },
    { label: 'America/Marigot (UTC-04:00)', value: 'America/Marigot' },
    { label: 'America/Martinique (UTC-04:00)', value: 'America/Martinique' },
    { label: 'America/Matamoros (UTC-06:00)', value: 'America/Matamoros' },
    { label: 'America/Mazatlan (UTC-07:00)', value: 'America/Mazatlan' },
    { label: 'America/Menominee (UTC-06:00)', value: 'America/Menominee' },
    { label: 'America/Merida (UTC-06:00)', value: 'America/Merida' },
    { label: 'America/Metlakatla (UTC-09:00)', value: 'America/Metlakatla' },
    { label: 'America/Mexico_City (UTC-06:00)', value: 'America/Mexico_City' },
    { label: 'America/Miquelon (UTC-03:00)', value: 'America/Miquelon' },
    { label: 'America/Moncton (UTC-04:00)', value: 'America/Moncton' },
    { label: 'America/Monterrey (UTC-06:00)', value: 'America/Monterrey' },
    { label: 'America/Montevideo (UTC-03:00)', value: 'America/Montevideo' },
    { label: 'America/Montserrat (UTC-04:00)', value: 'America/Montserrat' },
    { label: 'America/Nassau (UTC-05:00)', value: 'America/Nassau' },
    { label: 'America/New_York (UTC-05:00)', value: 'America/New_York' },
    { label: 'America/Nipigon (UTC-05:00)', value: 'America/Nipigon' },
    { label: 'America/Nome (UTC-09:00)', value: 'America/Nome' },
    { label: 'America/Noronha (UTC-02:00)', value: 'America/Noronha' },
    { label: 'America/North_Dakota/Beulah (UTC-06:00)', value: 'America/North_Dakota/Beulah' },
    { label: 'America/North_Dakota/Center (UTC-06:00)', value: 'America/North_Dakota/Center' },
    {
      label: 'America/North_Dakota/New_Salem (UTC-06:00)',
      value: 'America/North_Dakota/New_Salem'
    },
    { label: 'America/Ojinaga (UTC-07:00)', value: 'America/Ojinaga' },
    { label: 'America/Panama (UTC-05:00)', value: 'America/Panama' },
    { label: 'America/Pangnirtung (UTC-05:00)', value: 'America/Pangnirtung' },
    { label: 'America/Paramaribo (UTC-03:00)', value: 'America/Paramaribo' },
    { label: 'America/Phoenix (UTC-07:00)', value: 'America/Phoenix' },
    { label: 'America/Port-au-Prince (UTC-05:00)', value: 'America/Port-au-Prince' },
    { label: 'America/Port_of_Spain (UTC-04:00)', value: 'America/Port_of_Spain' },
    { label: 'America/Porto_Velho (UTC-04:00)', value: 'America/Porto_Velho' },
    { label: 'America/Puerto_Rico (UTC-04:00)', value: 'America/Puerto_Rico' },
    { label: 'America/Punta_Arenas (UTC-03:00)', value: 'America/Punta_Arenas' },
    { label: 'America/Rainy_River (UTC-06:00)', value: 'America/Rainy_River' },
    { label: 'America/Rankin_Inlet (UTC-06:00)', value: 'America/Rankin_Inlet' },
    { label: 'America/Recife (UTC-03:00)', value: 'America/Recife' },
    { label: 'America/Regina (UTC-06:00)', value: 'America/Regina' },
    { label: 'America/Resolute (UTC-06:00)', value: 'America/Resolute' },
    { label: 'America/Rio_Branco (UTC-05:00)', value: 'America/Rio_Branco' },
    { label: 'America/Santarem (UTC-03:00)', value: 'America/Santarem' },
    { label: 'America/Santiago (UTC-04:00)', value: 'America/Santiago' },
    { label: 'America/Santo_Domingo (UTC-04:00)', value: 'America/Santo_Domingo' },
    { label: 'America/Sao_Paulo (UTC-03:00)', value: 'America/Sao_Paulo' },
    { label: 'America/Scoresbysund (UTC-01:00)', value: 'America/Scoresbysund' },
    { label: 'America/Sitka (UTC-09:00)', value: 'America/Sitka' },
    { label: 'America/St_Barthelemy (UTC-04:00)', value: 'America/St_Barthelemy' },
    { label: 'America/St_Johns (UTC-03:30)', value: 'America/St_Johns' },
    { label: 'America/St_Kitts (UTC-04:00)', value: 'America/St_Kitts' },
    { label: 'America/St_Lucia (UTC-04:00)', value: 'America/St_Lucia' },
    { label: 'America/St_Thomas (UTC-04:00)', value: 'America/St_Thomas' },
    { label: 'America/St_Vincent (UTC-04:00)', value: 'America/St_Vincent' },
    { label: 'America/Swift_Current (UTC-06:00)', value: 'America/Swift_Current' },
    { label: 'America/Tegucigalpa (UTC-06:00)', value: 'America/Tegucigalpa' },
    { label: 'America/Thule (UTC-04:00)', value: 'America/Thule' },
    { label: 'America/Thunder_Bay (UTC-05:00)', value: 'America/Thunder_Bay' },
    { label: 'America/Tijuana (UTC-08:00)', value: 'America/Tijuana' },
    { label: 'America/Toronto (UTC-05:00)', value: 'America/Toronto' },
    { label: 'America/Tortola (UTC-04:00)', value: 'America/Tortola' },
    { label: 'America/Vancouver (UTC-08:00)', value: 'America/Vancouver' },
    { label: 'America/Whitehorse (UTC-07:00)', value: 'America/Whitehorse' },
    { label: 'America/Winnipeg (UTC-06:00)', value: 'America/Winnipeg' },
    { label: 'America/Yakutat (UTC-09:00)', value: 'America/Yakutat' },
    { label: 'America/Yellowknife (UTC-07:00)', value: 'America/Yellowknife' },
    { label: 'Antarctica/Casey (UTC+11:00)', value: 'Antarctica/Casey' },
    { label: 'Antarctica/Davis (UTC+07:00)', value: 'Antarctica/Davis' },
    { label: 'Antarctica/DumontDUrville (UTC+10:00)', value: 'Antarctica/DumontDUrville' },
    { label: 'Antarctica/Macquarie (UTC+11:00)', value: 'Antarctica/Macquarie' },
    { label: 'Antarctica/Mawson (UTC+05:00)', value: 'Antarctica/Mawson' },
    { label: 'Antarctica/McMurdo (UTC+12:00)', value: 'Antarctica/McMurdo' },
    { label: 'Antarctica/Palmer (UTC-03:00)', value: 'Antarctica/Palmer' },
    { label: 'Antarctica/Rothera (UTC-03:00)', value: 'Antarctica/Rothera' },
    { label: 'Antarctica/Syowa (UTC+03:00)', value: 'Antarctica/Syowa' },
    { label: 'Antarctica/Troll (UTC+00:00)', value: 'Antarctica/Troll' },
    { label: 'Antarctica/Vostok (UTC+06:00)', value: 'Antarctica/Vostok' },
    { label: 'Arctic/Longyearbyen (UTC+01:00)', value: 'Arctic/Longyearbyen' },
    { label: 'Asia/Aden (UTC+03:00)', value: 'Asia/Aden' },
    { label: 'Asia/Almaty (UTC+06:00)', value: 'Asia/Almaty' },
    { label: 'Asia/Amman (UTC+03:00)', value: 'Asia/Amman' },
    { label: 'Asia/Anadyr (UTC+12:00)', value: 'Asia/Anadyr' },
    { label: 'Asia/Aqtau (UTC+05:00)', value: 'Asia/Aqtau' },
    { label: 'Asia/Aqtobe (UTC+05:00)', value: 'Asia/Aqtobe' },
    { label: 'Asia/Ashgabat (UTC+05:00)', value: 'Asia/Ashgabat' },
    { label: 'Asia/Atyrau (UTC+05:00)', value: 'Asia/Atyrau' },
    { label: 'Asia/Baghdad (UTC+03:00)', value: 'Asia/Baghdad' },
    { label: 'Asia/Bahrain (UTC+03:00)', value: 'Asia/Bahrain' },
    { label: 'Asia/Baku (UTC+04:00)', value: 'Asia/Baku' },
    { label: 'Asia/Bangkok (UTC+07:00)', value: 'Asia/Bangkok' },
    { label: 'Asia/Barnaul (UTC+07:00)', value: 'Asia/Barnaul' },
    { label: 'Asia/Beirut (UTC+02:00)', value: 'Asia/Beirut' },
    { label: 'Asia/Bishkek (UTC+06:00)', value: 'Asia/Bishkek' },
    { label: 'Asia/Brunei (UTC+08:00)', value: 'Asia/Brunei' },
    { label: 'Asia/Chita (UTC+09:00)', value: 'Asia/Chita' },
    { label: 'Asia/Choibalsan (UTC+08:00)', value: 'Asia/Choibalsan' },
    { label: 'Asia/Colombo (UTC+05:30)', value: 'Asia/Colombo' },
    { label: 'Asia/Damascus (UTC+03:00)', value: 'Asia/Damascus' },
    { label: 'Asia/Dhaka (UTC+06:00)', value: 'Asia/Dhaka' },
    { label: 'Asia/Dili (UTC+09:00)', value: 'Asia/Dili' },
    { label: 'Asia/Dubai (UTC+04:00)', value: 'Asia/Dubai' },
    { label: 'Asia/Dushanbe (UTC+05:00)', value: 'Asia/Dushanbe' },
    { label: 'Asia/Famagusta (UTC+02:00)', value: 'Asia/Famagusta' },
    { label: 'Asia/Gaza (UTC+02:00)', value: 'Asia/Gaza' },
    { label: 'Asia/Hebron (UTC+02:00)', value: 'Asia/Hebron' },
    { label: 'Asia/Ho_Chi_Minh (UTC+07:00)', value: 'Asia/Ho_Chi_Minh' },
    { label: 'Asia/Hong_Kong (UTC+08:00)', value: 'Asia/Hong_Kong' },
    { label: 'Asia/Hovd (UTC+07:00)', value: 'Asia/Hovd' },
    { label: 'Asia/Irkutsk (UTC+08:00)', value: 'Asia/Irkutsk' },
    { label: 'Asia/Jakarta (UTC+07:00)', value: 'Asia/Jakarta' },
    { label: 'Asia/Jayapura (UTC+09:00)', value: 'Asia/Jayapura' },
    { label: 'Asia/Jerusalem (UTC+02:00)', value: 'Asia/Jerusalem' },
    { label: 'Asia/Kabul (UTC+04:30)', value: 'Asia/Kabul' },
    { label: 'Asia/Kamchatka (UTC+12:00)', value: 'Asia/Kamchatka' },
    { label: 'Asia/Karachi (UTC+05:00)', value: 'Asia/Karachi' },
    { label: 'Asia/Kathmandu (UTC+05:45)', value: 'Asia/Kathmandu' },
    { label: 'Asia/Khandyga (UTC+09:00)', value: 'Asia/Khandyga' },
    { label: 'Asia/Kolkata (UTC+05:30)', value: 'Asia/Kolkata' },
    { label: 'Asia/Krasnoyarsk (UTC+07:00)', value: 'Asia/Krasnoyarsk' },
    { label: 'Asia/Kuala_Lumpur (UTC+08:00)', value: 'Asia/Kuala_Lumpur' },
    { label: 'Asia/Kuching (UTC+08:00)', value: 'Asia/Kuching' },
    { label: 'Asia/Kuwait (UTC+03:00)', value: 'Asia/Kuwait' },
    { label: 'Asia/Macau (UTC+08:00)', value: 'Asia/Macau' },
    { label: 'Asia/Magadan (UTC+11:00)', value: 'Asia/Magadan' },
    { label: 'Asia/Makassar (UTC+08:00)', value: 'Asia/Makassar' },
    { label: 'Asia/Manila (UTC+08:00)', value: 'Asia/Manila' },
    { label: 'Asia/Muscat (UTC+04:00)', value: 'Asia/Muscat' },
    { label: 'Asia/Nicosia (UTC+02:00)', value: 'Asia/Nicosia' },
    { label: 'Asia/Novokuznetsk (UTC+07:00)', value: 'Asia/Novokuznetsk' },
    { label: 'Asia/Novosibirsk (UTC+07:00)', value: 'Asia/Novosibirsk' },
    { label: 'Asia/Omsk (UTC+06:00)', value: 'Asia/Omsk' },
    { label: 'Asia/Oral (UTC+05:00)', value: 'Asia/Oral' },
    { label: 'Asia/Phnom_Penh (UTC+07:00)', value: 'Asia/Phnom_Penh' },
    { label: 'Asia/Pontianak (UTC+07:00)', value: 'Asia/Pontianak' },
    { label: 'Asia/Pyongyang (UTC+09:00)', value: 'Asia/Pyongyang' },
    { label: 'Asia/Qatar (UTC+03:00)', value: 'Asia/Qatar' },
    { label: 'Asia/Qyzylorda (UTC+05:00)', value: 'Asia/Qyzylorda' },
    { label: 'Asia/Riyadh (UTC+03:00)', value: 'Asia/Riyadh' },
    { label: 'Asia/Sakhalin (UTC+11:00)', value: 'Asia/Sakhalin' },
    { label: 'Asia/Samarkand (UTC+05:00)', value: 'Asia/Samarkand' },
    { label: 'Asia/Seoul (UTC+09:00)', value: 'Asia/Seoul' },
    { label: 'Asia/Shanghai (UTC+08:00)', value: 'Asia/Shanghai' },
    { label: 'Asia/Singapore (UTC+08:00)', value: 'Asia/Singapore' },
    { label: 'Asia/Srednekolymsk (UTC+11:00)', value: 'Asia/Srednekolymsk' },
    { label: 'Asia/Taipei (UTC+08:00)', value: 'Asia/Taipei' },
    { label: 'Asia/Tashkent (UTC+05:00)', value: 'Asia/Tashkent' },
    { label: 'Asia/Tbilisi (UTC+04:00)', value: 'Asia/Tbilisi' },
    { label: 'Asia/Tehran (UTC+03:30)', value: 'Asia/Tehran' },
    { label: 'Asia/Thimphu (UTC+06:00)', value: 'Asia/Thimphu' },
    { label: 'Asia/Tokyo (UTC+09:00)', value: 'Asia/Tokyo' },
    { label: 'Asia/Tomsk (UTC+07:00)', value: 'Asia/Tomsk' },
    { label: 'Asia/Ulaanbaatar (UTC+08:00)', value: 'Asia/Ulaanbaatar' },
    { label: 'Asia/Urumqi (UTC+06:00)', value: 'Asia/Urumqi' },
    { label: 'Asia/Ust-Nera (UTC+10:00)', value: 'Asia/Ust-Nera' },
    { label: 'Asia/Vientiane (UTC+07:00)', value: 'Asia/Vientiane' },
    { label: 'Asia/Vladivostok (UTC+10:00)', value: 'Asia/Vladivostok' },
    { label: 'Asia/Yakutsk (UTC+09:00)', value: 'Asia/Yakutsk' },
    { label: 'Asia/Yangon (UTC+06:30)', value: 'Asia/Yangon' },
    { label: 'Asia/Yekaterinburg (UTC+05:00)', value: 'Asia/Yekaterinburg' },
    { label: 'Asia/Yerevan (UTC+04:00)', value: 'Asia/Yerevan' },
    { label: 'Atlantic/Azores (UTC-01:00)', value: 'Atlantic/Azores' },
    { label: 'Atlantic/Bermuda (UTC-04:00)', value: 'Atlantic/Bermuda' },
    { label: 'Atlantic/Canary (UTC+00:00)', value: 'Atlantic/Canary' },
    { label: 'Atlantic/Cape_Verde (UTC-01:00)', value: 'Atlantic/Cape_Verde' },
    { label: 'Atlantic/Faroe (UTC+00:00)', value: 'Atlantic/Faroe' },
    { label: 'Atlantic/Madeira (UTC+00:00)', value: 'Atlantic/Madeira' },
    { label: 'Atlantic/Reykjavik (UTC+00:00)', value: 'Atlantic/Reykjavik' },
    { label: 'Atlantic/South_Georgia (UTC-02:00)', value: 'Atlantic/South_Georgia' },
    { label: 'Atlantic/St_Helena (UTC+00:00)', value: 'Atlantic/St_Helena' },
    { label: 'Atlantic/Stanley (UTC-03:00)', value: 'Atlantic/Stanley' },
    { label: 'Australia/Adelaide (UTC+09:30)', value: 'Australia/Adelaide' },
    { label: 'Australia/Brisbane (UTC+10:00)', value: 'Australia/Brisbane' },
    { label: 'Australia/Broken_Hill (UTC+09:30)', value: 'Australia/Broken_Hill' },
    { label: 'Australia/Currie (UTC+10:00)', value: 'Australia/Currie' },
    { label: 'Australia/Darwin (UTC+09:30)', value: 'Australia/Darwin' },
    { label: 'Australia/Eucla (UTC+08:45)', value: 'Australia/Eucla' },
    { label: 'Australia/Hobart (UTC+10:00)', value: 'Australia/Hobart' },
    { label: 'Australia/Lindeman (UTC+10:00)', value: 'Australia/Lindeman' },
    { label: 'Australia/Lord_Howe (UTC+10:30)', value: 'Australia/Lord_Howe' },
    { label: 'Australia/Melbourne (UTC+10:00)', value: 'Australia/Melbourne' },
    { label: 'Australia/Perth (UTC+08:00)', value: 'Australia/Perth' },
    { label: 'Australia/Sydney (UTC+10:00)', value: 'Australia/Sydney' },
    { label: 'Europe/Amsterdam (UTC+01:00)', value: 'Europe/Amsterdam' },
    { label: 'Europe/Andorra (UTC+01:00)', value: 'Europe/Andorra' },
    { label: 'Europe/Astrakhan (UTC+04:00)', value: 'Europe/Astrakhan' },
    { label: 'Europe/Athens (UTC+02:00)', value: 'Europe/Athens' },
    { label: 'Europe/Belgrade (UTC+01:00)', value: 'Europe/Belgrade' },
    { label: 'Europe/Berlin (UTC+01:00)', value: 'Europe/Berlin' },
    { label: 'Europe/Bratislava (UTC+01:00)', value: 'Europe/Bratislava' },
    { label: 'Europe/Brussels (UTC+01:00)', value: 'Europe/Brussels' },
    { label: 'Europe/Bucharest (UTC+02:00)', value: 'Europe/Bucharest' },
    { label: 'Europe/Budapest (UTC+01:00)', value: 'Europe/Budapest' },
    { label: 'Europe/Busingen (UTC+01:00)', value: 'Europe/Busingen' },
    { label: 'Europe/Chisinau (UTC+02:00)', value: 'Europe/Chisinau' },
    { label: 'Europe/Copenhagen (UTC+01:00)', value: 'Europe/Copenhagen' },
    { label: 'Europe/Dublin (UTC+00:00)', value: 'Europe/Dublin' },
    { label: 'Europe/Gibraltar (UTC+01:00)', value: 'Europe/Gibraltar' },
    { label: 'Europe/Guernsey (UTC+00:00)', value: 'Europe/Guernsey' },
    { label: 'Europe/Helsinki (UTC+02:00)', value: 'Europe/Helsinki' },
    { label: 'Europe/Isle_of_Man (UTC+00:00)', value: 'Europe/Isle_of_Man' },
    { label: 'Europe/Istanbul (UTC+03:00)', value: 'Europe/Istanbul' },
    { label: 'Europe/Jersey (UTC+00:00)', value: 'Europe/Jersey' },
    { label: 'Europe/Kaliningrad (UTC+02:00)', value: 'Europe/Kaliningrad' },
    { label: 'Europe/Kiev (UTC+02:00)', value: 'Europe/Kiev' },
    { label: 'Europe/Kirov (UTC+03:00)', value: 'Europe/Kirov' },
    { label: 'Europe/Lisbon (UTC+00:00)', value: 'Europe/Lisbon' },
    { label: 'Europe/Ljubljana (UTC+01:00)', value: 'Europe/Ljubljana' },
    { label: 'Europe/London (UTC+00:00)', value: 'Europe/London' },
    { label: 'Europe/Luxembourg (UTC+01:00)', value: 'Europe/Luxembourg' },
    { label: 'Europe/Madrid (UTC+01:00)', value: 'Europe/Madrid' },
    { label: 'Europe/Malta (UTC+01:00)', value: 'Europe/Malta' },
    { label: 'Europe/Mariehamn (UTC+02:00)', value: 'Europe/Mariehamn' },
    { label: 'Europe/Minsk (UTC+03:00)', value: 'Europe/Minsk' },
    { label: 'Europe/Monaco (UTC+01:00)', value: 'Europe/Monaco' },
    { label: 'Europe/Moscow (UTC+03:00)', value: 'Europe/Moscow' },
    { label: 'Europe/Oslo (UTC+01:00)', value: 'Europe/Oslo' },
    { label: 'Europe/Paris (UTC+01:00)', value: 'Europe/Paris' },
    { label: 'Europe/Podgorica (UTC+01:00)', value: 'Europe/Podgorica' },
    { label: 'Europe/Prague (UTC+01:00)', value: 'Europe/Prague' },
    { label: 'Europe/Riga (UTC+02:00)', value: 'Europe/Riga' },
    { label: 'Europe/Rome (UTC+01:00)', value: 'Europe/Rome' },
    { label: 'Europe/Samara (UTC+04:00)', value: 'Europe/Samara' },
    { label: 'Europe/San_Marino (UTC+01:00)', value: 'Europe/San_Marino' },
    { label: 'Europe/Sarajevo (UTC+01:00)', value: 'Europe/Sarajevo' },
    { label: 'Europe/Saratov (UTC+04:00)', value: 'Europe/Saratov' },
    { label: 'Europe/Simferopol (UTC+03:00)', value: 'Europe/Simferopol' },
    { label: 'Europe/Skopje (UTC+01:00)', value: 'Europe/Skopje' },
    { label: 'Europe/Sofia (UTC+02:00)', value: 'Europe/Sofia' },
    { label: 'Europe/Stockholm (UTC+01:00)', value: 'Europe/Stockholm' },
    { label: 'Europe/Tallinn (UTC+02:00)', value: 'Europe/Tallinn' },
    { label: 'Europe/Tirane (UTC+01:00)', value: 'Europe/Tirane' },
    { label: 'Europe/Ulyanovsk (UTC+04:00)', value: 'Europe/Ulyanovsk' },
    { label: 'Europe/Uzhgorod (UTC+02:00)', value: 'Europe/Uzhgorod' },
    { label: 'Europe/Vaduz (UTC+01:00)', value: 'Europe/Vaduz' },
    { label: 'Europe/Vatican (UTC+01:00)', value: 'Europe/Vatican' },
    { label: 'Europe/Vienna (UTC+01:00)', value: 'Europe/Vienna' },
    { label: 'Europe/Vilnius (UTC+02:00)', value: 'Europe/Vilnius' },
    { label: 'Europe/Volgograd (UTC+03:00)', value: 'Europe/Volgograd' },
    { label: 'Europe/Warsaw (UTC+01:00)', value: 'Europe/Warsaw' },
    { label: 'Europe/Zagreb (UTC+01:00)', value: 'Europe/Zagreb' },
    { label: 'Europe/Zaporozhye (UTC+02:00)', value: 'Europe/Zaporozhye' },
    { label: 'Europe/Zurich (UTC+01:00)', value: 'Europe/Zurich' },
    { label: 'Indian/Antananarivo (UTC+03:00)', value: 'Indian/Antananarivo' },
    { label: 'Indian/Chagos (UTC+06:00)', value: 'Indian/Chagos' },
    { label: 'Indian/Christmas (UTC+07:00)', value: 'Indian/Christmas' },
    { label: 'Indian/Cocos (UTC+06:30)', value: 'Indian/Cocos' },
    { label: 'Indian/Comoro (UTC+03:00)', value: 'Indian/Comoro' },
    { label: 'Indian/Kerguelen (UTC+05:00)', value: 'Indian/Kerguelen' },
    { label: 'Indian/Mahe (UTC+04:00)', value: 'Indian/Mahe' },
    { label: 'Indian/Maldives (UTC+05:00)', value: 'Indian/Maldives' },
    { label: 'Indian/Mauritius (UTC+04:00)', value: 'Indian/Mauritius' },
    { label: 'Indian/Mayotte (UTC+03:00)', value: 'Indian/Mayotte' },
    { label: 'Indian/Reunion (UTC+04:00)', value: 'Indian/Reunion' },
    { label: 'Pacific/Apia (UTC+13:00)', value: 'Pacific/Apia' },
    { label: 'Pacific/Auckland (UTC+12:00)', value: 'Pacific/Auckland' },
    { label: 'Pacific/Bougainville (UTC+11:00)', value: 'Pacific/Bougainville' },
    { label: 'Pacific/Chatham (UTC+12:45)', value: 'Pacific/Chatham' },
    { label: 'Pacific/Chuuk (UTC+10:00)', value: 'Pacific/Chuuk' },
    { label: 'Pacific/Easter (UTC-06:00)', value: 'Pacific/Easter' },
    { label: 'Pacific/Efate (UTC+11:00)', value: 'Pacific/Efate' },
    { label: 'Pacific/Enderbury (UTC+13:00)', value: 'Pacific/Enderbury' },
    { label: 'Pacific/Fakaofo (UTC+13:00)', value: 'Pacific/Fakaofo' },
    { label: 'Pacific/Fiji (UTC+12:00)', value: 'Pacific/Fiji' },
    { label: 'Pacific/Funafuti (UTC+12:00)', value: 'Pacific/Funafuti' },
    { label: 'Pacific/Galapagos (UTC-06:00)', value: 'Pacific/Galapagos' },
    { label: 'Pacific/Gambier (UTC-09:00)', value: 'Pacific/Gambier' },
    { label: 'Pacific/Guadalcanal (UTC+11:00)', value: 'Pacific/Guadalcanal' },
    { label: 'Pacific/Guam (UTC+10:00)', value: 'Pacific/Guam' },
    { label: 'Pacific/Honolulu (UTC-10:00)', value: 'Pacific/Honolulu' },
    { label: 'Pacific/Kiritimati (UTC+14:00)', value: 'Pacific/Kiritimati' },
    { label: 'Pacific/Kosrae (UTC+11:00)', value: 'Pacific/Kosrae' },
    { label: 'Pacific/Kwajalein (UTC+12:00)', value: 'Pacific/Kwajalein' },
    { label: 'Pacific/Majuro (UTC+12:00)', value: 'Pacific/Majuro' },
    { label: 'Pacific/Marquesas (UTC-09:30)', value: 'Pacific/Marquesas' },
    { label: 'Pacific/Midway (UTC-11:00)', value: 'Pacific/Midway' },
    { label: 'Pacific/Nauru (UTC+12:00)', value: 'Pacific/Nauru' },
    { label: 'Pacific/Niue (UTC-11:00)', value: 'Pacific/Niue' },
    { label: 'Pacific/Norfolk (UTC+11:00)', value: 'Pacific/Norfolk' },
    { label: 'Pacific/Noumea (UTC+11:00)', value: 'Pacific/Noumea' },
    { label: 'Pacific/Pago_Pago (UTC-11:00)', value: 'Pacific/Pago_Pago' },
    { label: 'Pacific/Palau (UTC+09:00)', value: 'Pacific/Palau' },
    { label: 'Pacific/Pitcairn (UTC-08:00)', value: 'Pacific/Pitcairn' },
    { label: 'Pacific/Pohnpei (UTC+11:00)', value: 'Pacific/Pohnpei' },
    { label: 'Pacific/Port_Moresby (UTC+10:00)', value: 'Pacific/Port_Moresby' },
    { label: 'Pacific/Rarotonga (UTC-10:00)', value: 'Pacific/Rarotonga' },
    { label: 'Pacific/Saipan (UTC+10:00)', value: 'Pacific/Saipan' },
    { label: 'Pacific/Tahiti (UTC-10:00)', value: 'Pacific/Tahiti' },
    { label: 'Pacific/Tarawa (UTC+12:00)', value: 'Pacific/Tarawa' },
    { label: 'Pacific/Tongatapu (UTC+13:00)', value: 'Pacific/Tongatapu' },
    { label: 'Pacific/Wake (UTC+12:00)', value: 'Pacific/Wake' },
    { label: 'Pacific/Wallis (UTC+12:00)', value: 'Pacific/Wallis' }
  ];

  return (
    <Form
      layout="vertical"
      className="update-form"
      name="update-form"
      size="large"
      onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <Flex vertical gap={'32px'}>
          <Flex vertical gap={'20px'}>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Default language')}
                  {...getValidationStatus(errors, 'default_lang')}
                  required={false}>
                  <Controller
                    name="default_lang"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={LANG_TYPES}
                        showSearch={false}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Default theme')}
                  {...getValidationStatus(errors, 'default_theme')}
                  required={false}>
                  <Controller
                    name="default_theme"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={THEME_TYPES}
                        showSearch={false}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Default timezone')}
                  {...getValidationStatus(errors, 'default_timezone')}
                  required={false}>
                  <Controller
                    name="default_timezone"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={TIMEZONES}
                        showSearch={true}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Working time')}
                  {...getValidationStatus(errors, 'work_period')}
                  required={true}>
                  <Controller
                    name="work_period"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Max history display period')}
                  {...getValidationStatus(errors, 'history_period')}
                  required={true}>
                  <Controller
                    name="history_period"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Time filter default period')}
                  {...getValidationStatus(errors, 'period_default')}
                  required={true}>
                  <Controller
                    name="period_default"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={rangePresets}
                        showSearch={false}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Max period for time selector')}
                  {...getValidationStatus(errors, 'max_period')}
                  required={true}>
                  <Controller
                    name="max_period"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Show warning if Zabbix server is down')}
                  {...getValidationStatus(errors, 'server_check_interval')}
                  required={false}>
                  <Controller
                    name="server_check_interval"
                    control={control}
                    render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Show technical errors')}
                  {...getValidationStatus(errors, 'show_technical_errors')}
                  required={false}>
                  <Controller
                    name="show_technical_errors"
                    control={control}
                    render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Flex>
          {!readOnly && (
            <Form.Item>
              <Flex align="center" justify="end" gap="16px">
                <CustomModalConfirm
                  quicklyClose={true}
                  trigger={<CustomButton htmlType="button">{t('Reset defaults')}</CustomButton>}
                  onOk={() => onResetDefaults()}
                  content={t(`Reset all fields to default values ?`) as string}
                />
                <CustomButton
                  type="primary"
                  htmlType="submit"
                  loading={actionLoading}
                  disabled={actionLoading}>
                  {t('Update')}
                </CustomButton>
              </Flex>
            </Form.Item>
          )}
        </Flex>
      </FormProvider>
    </Form>
  );
};

export default UpdateForm;
