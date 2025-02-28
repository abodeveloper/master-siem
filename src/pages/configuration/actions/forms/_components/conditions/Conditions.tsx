import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Col, Flex, Form, Modal, Row, Table, Typography } from 'antd';
import {
  DiscoveryRuleMethods,
  HostGroupMethods,
  HostMethods,
  ProxyMethods,
  TemplateMethods,
  TriggerMethods
} from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelectWithFilter from 'components/form-elements/custom-select-with-filter/CustomSelectWithFilter';
import CustomSelectWithCheckModal from 'components/form-elements/custom-select-wtih-check-modal/CustomSelectWithCheckModal';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useOptions from 'hooks/api/useOptions';
import useSeverity from 'hooks/options/useSeverity';
import { t } from 'i18next';
import { get } from 'lodash';
import { SeverityTag } from 'pages/monitoring/problems/useProblemsColumns';
import { useEffect, useMemo, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { getLabelFromValue, getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

const Conditions = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
  const { eventsource } = useParams();

  const [data, setData] = useState<any[]>(defaultData);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setIsModalVisible(true);
  };

  const handleDelete = (index: number) => {
    setData((prevData) => prevData.filter((_, i) => i !== index));
  };

  const handleSubmitFunc = (values: any) => {
    if (editingIndex !== null) {
      handleUpdate(values);
    } else {
      handleAdd(values);
    }
    setEditingIndex(null);
  };

  const handleUpdate = (values: any) => {
    setData((prevData) => prevData.map((item, i) => (i === editingIndex ? values : item)));
    setIsModalVisible(false);
  };

  const handleAdd = (values: any) => {
    setData((prevData) => [...prevData, { ...values }]);
    setIsModalVisible(false);
  };

  const openAddModal = () => {
    setEditingIndex(null);
    setIsModalVisible(true);
  };

  const closeAddModal = () => {
    setEditingIndex(null);
    setIsModalVisible(false);
  };

  const columns = [
    {
      title: t('Label'),
      dataIndex: 'formulaid',
      width: '80px',
      render: (label: string) => <>{label}</>
    },
    {
      title: t('Name'),
      dataIndex: 'conditiontype',
      render: (conditiontype: string, item: Record<string, any>) => {
        const operator = get(item, 'operator');
        const value = get(item, 'value');

        switch (Number(conditiontype)) {
          case 0:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>
                  {getLabelFromValue(HOST_GROUP_OPTIONS, value)}
                </Typography.Text>
              </Flex>
            );
          case 1:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>{getLabelFromValue(HOST_OPTIONS, value)}</Typography.Text>
              </Flex>
            );
          case 2:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>
                  {getLabelFromValue(TRIGGER_OPTIONS, value)}
                </Typography.Text>
              </Flex>
            );
          case 3:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>{value}</Typography.Text>
              </Flex>
            );
          case 4:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>
                  {getLabelFromValue(SEVERITY_OPTIONS, value)}
                </Typography.Text>
              </Flex>
            );
          case 6:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>{value}</Typography.Text>
              </Flex>
            );
          case 13:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>
                  {getLabelFromValue(TEMPLATE_OPTIONS, value)}
                </Typography.Text>
              </Flex>
            );
          case 25:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>{value}</Typography.Text>
              </Flex>
            );
          case 26:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>{value}</Typography.Text>
              </Flex>
            );
          case 7:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>{value}</Typography.Text>
              </Flex>
            );
          case 21:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>
                  {getLabelFromValue(DISCOVERY_OBJECT_OPTIONS, value)}
                </Typography.Text>
              </Flex>
            );
          case 19:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>
                  {getLabelFromValue(DISCOVERY_CHECK_OPTIONS, value)}
                </Typography.Text>
              </Flex>
            );
          case 18:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>
                  {getLabelFromValue(DISCOVERY_RULE_OPTIONS, value)}
                </Typography.Text>
              </Flex>
            );
          case 10:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>
                  {getLabelFromValue(DISCOVERY_STATUS_OPTIONS, value)}
                </Typography.Text>
              </Flex>
            );
          case 20:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>{getLabelFromValue(PROXY_OPTIONS, value)}</Typography.Text>
              </Flex>
            );
          case 8:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>
                  {getLabelFromValue(SERVICE_TYPE_OPTIONS, value)}
                </Typography.Text>
              </Flex>
            );
          case 23:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>
                  {getLabelFromValue(EVENT_TYPE_OPTIONS, value)}
                </Typography.Text>
              </Flex>
            );
          default:
            return (
              <Flex align="center" gap={'5px'}>
                <Typography.Text>
                  {getLabelFromValue(CONDITION_TYPE_OPTIONS, conditiontype)}
                </Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(Object.values(OPERATOR_TYPES), operator)}
                </Typography.Text>
                <Typography.Text italic>{value}</Typography.Text>
              </Flex>
            );
        }
      }
    },
    {
      title: t('Actions', { ns: 'reports' }),
      width: '100px',
      render: (_, record: any, index: number) => (
        <Flex gap={'middle'}>
          <Button size="small" danger onClick={() => handleDelete(index)}>
            {t('Delete')}
          </Button>
        </Flex>
      )
    }
  ];

  useEffect(() => {
    const updatedData = [...data];
    setValue('conditions', updatedData);
  }, [data]);

  /// form

  const defaultValues = editingIndex !== null ? data[editingIndex] : null;

  const validationSchema = yup.object().shape({
    conditiontype: yup.string().required('Field is required !'),
    value: yup.string().when('conditiontype', {
      is: (val: string) =>
        val === '3' ||
        val === '26' ||
        val === '6' ||
        val === '7' ||
        val === '9' ||
        val === '11' ||
        val === '22' ||
        val === '24',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    triggerids: yup.array().when('conditiontype', {
      is: (val: string) => val === '2',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    severity: yup.string().when('conditiontype', {
      is: (val: string) => val === '4',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    hostids: yup.array().when('conditiontype', {
      is: (val: string) => val === '1',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    groupids: yup.array().when('conditiontype', {
      is: (val: string) => val === '0',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    tag: yup.string().when('conditiontype', {
      is: (val: string) => val === '25' || val === '26',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    templateids: yup.array().when('conditiontype', {
      is: (val: string) => val === '13',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    discovery_object: yup.string().when('conditiontype', {
      is: (val: string) => val === '21',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    dcheckids: yup.array().when('conditiontype', {
      is: (val: string) => val === '19',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    druleids: yup.array().when('conditiontype', {
      is: (val: string) => val === '18',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    discovery_status: yup.string().when('conditiontype', {
      is: (val: string) => val === '10',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    proxyid: yup.string().when('conditiontype', {
      is: (val: string) => val === '20',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    service_type: yup.string().when('conditiontype', {
      is: (val: string) => val === '8',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    }),
    event_type: yup.string().when('conditiontype', {
      is: (val: string) => val === '23',
      then: (schema) => schema.required('Field is required!'),
      otherwise: (schema) => schema.notRequired()
    })
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    conditiontype:
      eventsource == '0' ? '2' : eventsource == '1' ? '7' : eventsource == '2' ? '20' : '13',
    operator: '0'
  };

  const methods = useForm<any>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const {
    control,
    setValue: hookFormSetValue,
    formState: { errors },
    reset,
    watch,
    handleSubmit
  } = methods;

  const handleReset = () => {
    reset({});
  };

  const handleConditionSubmit = (
    values: any,
    conditions: any[],
    fieldName?: string,
    fieldName2?: string
  ) => {
    const conditiontype = get(values, 'conditiontype');
    const operator = get(values, 'operator');

    // Oxirgi `formulaid` ni olish uchun funksiya
    const getNextFormulaId = (currentConditions: any[]) => {
      if (!currentConditions.length) return 'A'; // Agar data bo‘sh bo‘lsa, "A" dan boshlaymiz

      const lastFormulaId = currentConditions
        .map((cond) => cond.formulaid)
        .filter(Boolean)
        .sort()
        .pop(); // Eng katta formulaid ni olish

      return String.fromCharCode((lastFormulaId?.charCodeAt(0) ?? 64) + 1);
    };

    let newConditions = [...conditions]; // Yangi shartlar ro‘yxati

    if (!fieldName) {
      const formulaid = getNextFormulaId(newConditions);

      // Shart oldindan mavjudligini tekshiramiz
      const exists = newConditions.some(
        (cond) => cond.conditiontype === conditiontype && cond.operator === operator
      );

      if (!exists) {
        newConditions.push({ conditiontype, operator, formulaid });
        handleSubmitFunc({ conditiontype, operator, formulaid });
      }

      handleReset();
      return;
    }

    const value = get(values, fieldName);
    const value2 = fieldName2 ? get(values, fieldName2) : undefined;

    if (Array.isArray(value)) {
      value.forEach((item: string) => {
        if (fieldName2 && Array.isArray(value2)) {
          value2.forEach((item2: string) => {
            const formulaid = getNextFormulaId(newConditions);

            const exists = newConditions.some(
              (cond) =>
                cond.conditiontype === conditiontype &&
                cond.operator === operator &&
                cond.value === item &&
                cond.value2 === item2
            );

            if (!exists) {
              newConditions.push({
                conditiontype,
                operator,
                value: item,
                value2: item2,
                formulaid
              });
              handleSubmitFunc({ conditiontype, operator, value: item, value2: item2, formulaid });
            } else {
              setIsModalVisible(false);
            }
          });
        } else {
          const formulaid = getNextFormulaId(newConditions);

          const exists = newConditions.some(
            (cond) =>
              cond.conditiontype === conditiontype &&
              cond.operator === operator &&
              cond.value === item
          );

          if (!exists) {
            newConditions.push({ conditiontype, operator, value: item, formulaid });
            handleSubmitFunc({ conditiontype, operator, value: item, formulaid });
          } else {
            setIsModalVisible(false);
          }
        }
      });
    } else if (fieldName2 && Array.isArray(value2)) {
      value2.forEach((item2: string) => {
        const formulaid = getNextFormulaId(newConditions);

        const exists = newConditions.some(
          (cond) =>
            cond.conditiontype === conditiontype &&
            cond.operator === operator &&
            cond.value === value &&
            cond.value2 === item2
        );

        if (!exists) {
          newConditions.push({ conditiontype, operator, value, value2: item2, formulaid });
          handleSubmitFunc({ conditiontype, operator, value, value2: item2, formulaid });
        } else {
          setIsModalVisible(false);
        }
      });
    } else {
      const formulaid = getNextFormulaId(newConditions);

      const exists = newConditions.some(
        (cond) =>
          cond.conditiontype === conditiontype &&
          cond.operator === operator &&
          cond.value === value &&
          (!fieldName2 || cond.value2 === value2)
      );

      if (!exists) {
        newConditions.push({
          conditiontype,
          operator,
          value,
          ...(fieldName2 ? { value2 } : {}),
          formulaid
        });
        handleSubmitFunc({
          conditiontype,
          operator,
          value,
          ...(fieldName2 ? { value2 } : {}),
          formulaid
        });
      } else {
        setIsModalVisible(false);
      }
    }

    handleReset();
  };

  const onSubmitHandler: SubmitHandler<any> = (values) => {
    const conditions: any[] = [...data];

    const conditiontype = get(values, 'conditiontype');

    switch (conditiontype) {
      case '0':
        handleConditionSubmit(values, data, 'groupids');
        break;
      case '1':
        handleConditionSubmit(values, conditions, 'hostids');
        break;
      case '2':
        handleConditionSubmit(values, conditions, 'triggerids');
        break;
      case '3':
        handleConditionSubmit(values, conditions, 'value');
        break;
      case '4':
        handleConditionSubmit(values, conditions, 'severity');
        break;
      case '6':
        handleConditionSubmit(values, conditions, 'value');
        break;
      case '13':
        handleConditionSubmit(values, conditions, 'templateids');
        break;
      case '16':
        handleConditionSubmit(values, conditions);
        break;
      case '25':
        handleConditionSubmit(values, conditions, 'tag');
        break;
      case '26':
        handleConditionSubmit(values, conditions, 'tag', 'value');
        break;
      case '7':
        handleConditionSubmit(values, conditions, 'value');
        break;
      case '21':
        handleConditionSubmit(values, conditions, 'discovery_object');
        break;
      case '19':
        handleConditionSubmit(values, conditions, 'dcheckids');
        break;
      case '18':
        handleConditionSubmit(values, conditions, 'druleids');
        break;
      case '10':
        handleConditionSubmit(values, conditions, 'discovery_status');
        break;
      case '20':
        handleConditionSubmit(values, conditions, 'proxyid');
        break;
      case '12':
        handleConditionSubmit(values, conditions, 'value');
        break;
      case '9':
        handleConditionSubmit(values, conditions, 'value');
        break;
      case '8':
        handleConditionSubmit(values, conditions, 'service_type');
        break;
      case '11':
        handleConditionSubmit(values, conditions, 'value');
        break;
      case '22':
        handleConditionSubmit(values, conditions, 'value');
        break;
      case '24':
        handleConditionSubmit(values, conditions, 'value');
        break;
      case '23':
        handleConditionSubmit(values, conditions, 'event_type');
        break;
    }
  };

  // Operator turlari
  const OPERATOR_TYPES = {
    equals: { label: t('equals'), value: '0' },
    notEquals: { label: t('does not equal'), value: '1' },
    contains: { label: t('contains'), value: '2' },
    notContains: { label: t('does not contain'), value: '3' },
    in: { label: t('in'), value: '4' },
    greaterThanOrEquals: { label: t('is greater than or equals'), value: '5' },
    lessThanOrEquals: { label: t('is less than or equals'), value: '6' },
    notIn: { label: t('not in'), value: '7' },
    matches: { label: t('matches'), value: '8' },
    notMatches: { label: t('does not match'), value: '9' },
    yes: { label: t('Yes'), value: '10' },
    no: { label: t('No'), value: '11' }
  };

  // Muayyan tur uchun mos operatorlarni olish
  const getConditionOperators = (keys: string[]) => {
    return keys.map((key) => OPERATOR_TYPES[key]).filter(Boolean); // `undefined` qiymatlarni olib tashlaydi
  };

  const OPERATOR_TYPE_OPTIONS = useMemo(() => {
    const conditiontype = Number(watch('conditiontype'));

    const EQUALS_NOT_EQUALS = ['equals', 'notEquals'];
    const CONTAINS_NOT_CONTAINS = ['contains', 'notContains'];
    const MATCHES_NOT_MATCHES = ['matches', 'notMatches'];
    const GREATER_LESS_THAN = ['greaterThanOrEquals', 'lessThanOrEquals'];

    const operatorsMap = {
      3: CONTAINS_NOT_CONTAINS, // Trigger name
      2: EQUALS_NOT_EQUALS, // Trigger
      4: [...EQUALS_NOT_EQUALS, ...GREATER_LESS_THAN], // Trigger severity
      1: EQUALS_NOT_EQUALS, // Host
      0: EQUALS_NOT_EQUALS, // Host group
      16: ['yes', 'no'], // Problem is suppressed
      25: [...EQUALS_NOT_EQUALS, ...CONTAINS_NOT_CONTAINS], // Tag name
      26: [...EQUALS_NOT_EQUALS, ...CONTAINS_NOT_CONTAINS], // Tag value
      13: EQUALS_NOT_EQUALS, // Template
      6: ['in', 'notIn'], // Time period
      28: [...EQUALS_NOT_EQUALS, ...CONTAINS_NOT_CONTAINS, ...MATCHES_NOT_MATCHES], // Service name
      7: EQUALS_NOT_EQUALS, // Host IP
      22: [...CONTAINS_NOT_CONTAINS, ...MATCHES_NOT_MATCHES], // Host name
      24: [...CONTAINS_NOT_CONTAINS, ...MATCHES_NOT_MATCHES], // Host metadata
      8: EQUALS_NOT_EQUALS, // Discovered service type
      9: EQUALS_NOT_EQUALS, // Discovered service port
      10: ['equals'], // Discovery status
      11: GREATER_LESS_THAN, // Uptime or downtime duration
      12: [...EQUALS_NOT_EQUALS, ...GREATER_LESS_THAN, ...CONTAINS_NOT_CONTAINS], // Received value
      18: EQUALS_NOT_EQUALS, // Discovery rule
      19: EQUALS_NOT_EQUALS, // Discovery check
      20: EQUALS_NOT_EQUALS, // Proxy
      21: ['equals'], // Discovery object
      23: ['equals'], // Event type
      27: EQUALS_NOT_EQUALS // Service
    };

    return getConditionOperators(operatorsMap[conditiontype] || []);
  }, [watch('conditiontype')]);

  useEffect(() => {
    if (OPERATOR_TYPE_OPTIONS.length > 0) {
      hookFormSetValue('operator', OPERATOR_TYPE_OPTIONS[0].value);
    }
  }, [OPERATOR_TYPE_OPTIONS]);

  const CONDITION_TYPES: Record<number, { label: string; value: string }[]> = {
    0: [
      { label: t('Trigger name'), value: '3' },
      { label: t('Trigger'), value: '2' },
      { label: t('Trigger severity'), value: '4' },
      { label: t('Host'), value: '1' },
      { label: t('Host group'), value: '0' },
      { label: t('Problem is suppressed'), value: '16' },
      { label: t('Tag name'), value: '25' },
      { label: t('Tag value'), value: '26' },
      { label: t('Template'), value: '13' },
      { label: t('Time period'), value: '6' }
    ],
    1: [
      { label: t('Host IP'), value: '7' },
      { label: t('Discovery check'), value: '19' },
      { label: t('Discovery object'), value: '21' },
      { label: t('Discovery rule'), value: '18' },
      { label: t('Discovery status'), value: '10' },
      { label: t('Proxy'), value: '20' },
      { label: t('Received value'), value: '12' },
      { label: t('Service port'), value: '9' },
      { label: t('Service type'), value: '8' },
      { label: t('Uptime / Downtime'), value: '11' }
    ],
    2: [
      { label: t('Host name'), value: '22' },
      { label: t('Host metadata'), value: '24' },
      { label: t('Proxy'), value: '20' }
    ],
    3: [
      { label: t('Event type'), value: '23' },
      { label: t('Host'), value: '1' },
      { label: t('Host group'), value: '0' },
      { label: t('Tag name'), value: '25' },
      { label: t('Tag value'), value: '26' },
      { label: t('Template'), value: '13' }
    ]
  };

  const CONDITION_TYPE_OPTIONS = CONDITION_TYPES[Number(eventsource)];

  const { options: HOST_GROUP_OPTIONS } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: {
      output: ['name', 'groupid']
    },
    options: { label: 'name', value: 'groupid' },
    enabled: eventsource == '0' || eventsource == '3'
  });

  const { options: HOST_OPTIONS } = useOptions({
    method: HostMethods.hostGet,
    params: {
      output: ['name', 'hostid'],
      selectGroups: ['name', 'groupid']
    },
    options: { label: 'name', value: 'hostid' },
    enabled: eventsource == '0' || eventsource == '3'
  });

  const { options: TRIGGER_OPTIONS } = useOptions({
    method: TriggerMethods.triggerGet,
    params: {
      output: ['description', 'triggerid', 'status', 'priority'],
      selectHosts: ['name', 'hostid']
    },
    options: { label: 'description', value: 'triggerid' },
    enabled: eventsource == '0'
  });

  const { options: TEMPLATE_OPTIONS } = useOptions({
    method: TemplateMethods.templateGet,
    params: {
      output: ['name', 'templateid'],
      selectGroups: ['name', 'groupid']
    },
    options: { label: 'name', value: 'templateid' },
    enabled: eventsource == '0' || eventsource == '3'
  });

  const { options: DISCOVERY_CHECK_OPTIONS } = useOptions({
    method: 'dcheck.get',
    params: {
      output: ['dcheckid'],
      selectDRules: ['name']
    },
    options: { label: 'drules[0].name', value: 'dcheckid' },
    enabled: eventsource == '1'
  });

  const { options: DISCOVERY_RULE_OPTIONS } = useOptions({
    method: DiscoveryRuleMethods.dRuleGet,
    params: {
      output: ['name', 'druleid']
    },
    options: { label: 'name', value: 'druleid' },
    enabled: eventsource == '1'
  });

  const { options: PROXY_OPTIONS } = useOptions({
    method: ProxyMethods.proxyGet,
    params: {
      output: ['host', 'proxyid']
    },
    options: { label: 'host', value: 'hostid' },
    enabled: eventsource == '1' || eventsource == '2'
  });

  const SEVERITY_OPTIONS = useSeverity();

  const DISCOVERY_OBJECT_OPTIONS = [
    { label: t('Device'), value: '0' },
    { label: t('Service'), value: '1' }
  ];

  const DISCOVERY_STATUS_OPTIONS = [
    { label: t('Up'), value: '0' },
    { label: t('Down'), value: '1' },
    { label: t('Discovered'), value: '2' },
    { label: t('Lost'), value: '3' }
  ];

  const SERVICE_TYPE_OPTIONS = [
    { label: 'FTP', value: '0' },
    { label: 'HTTP', value: '1' },
    { label: 'HTTPS', value: '2' },
    { label: 'ICMP ping', value: '3' },
    { label: 'IMAP', value: '4' },
    { label: 'LDAP', value: '5' },
    { label: 'NNTP', value: '6' },
    { label: 'POP', value: '7' },
    { label: 'SMTP', value: '8' },
    { label: 'SNMPv1 agent', value: '9' },
    { label: 'SNMPv2 agent', value: '10' },
    { label: 'SNMPv3 agent', value: '11' },
    { label: 'SSH', value: '12' },
    { label: 'TCP', value: '13' },
    { label: 'Telnet', value: '14' }
  ];

  const EVENT_TYPE_OPTIONS = [
    { label: t('Item in "not supported" state'), value: '0' },
    { label: t('Low-level discovery rule in "not supported" state'), value: '2' },
    { label: t('Trigger in "unknown" state'), value: '4' }
  ];
  
  useEffect(() => {
    reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);

  const conditiontype = watch('conditiontype');

  useEffect(() => {
    if (conditiontype === '23') {
      hookFormSetValue('event_type', '3');
    } else if (conditiontype === '7') {
      hookFormSetValue('value', '192.168.0.1-127,192.168.2.1');
    } else if (conditiontype === '10') {
      hookFormSetValue('discovery_status', '0');
    } else if (conditiontype === '9') {
      hookFormSetValue('value', '0-1023,1024-49151');
    } else if (conditiontype === '8') {
      hookFormSetValue('service_type', '12');
    } else if (conditiontype === '11') {
      hookFormSetValue('value', '600');
    } else if (conditiontype === '4') {
      hookFormSetValue('severity', '0');
    } else if (conditiontype === '6') {
      hookFormSetValue('value', '1-7,00:00-24:00');
    } else {
      hookFormSetValue('value', '');
    }
  }, [conditiontype]);

  return (
    <Flex vertical gap={'large'}>
      <Table
        columns={columns}
        bordered={true}
        dataSource={data}
        rowKey="id"
        pagination={false}
        footer={() => (
          <Flex gap={'large'}>
            <CustomButton size={'middle'} type="primary" onClick={openAddModal}>
              {t('Add')}
            </CustomButton>
          </Flex>
        )}
      />
      <Modal
        title={editingIndex !== null ? t('Edit', { ns: 'reports' }) : t('Add', { ns: 'reports' })}
        width={600}
        open={isModalVisible}
        footer={null}
        onCancel={closeAddModal}>
        <Form layout="vertical" name="form" size="large" onFinish={handleSubmit(onSubmitHandler)}>
          <>
            <Row gutter={[20, 20]} style={{ marginTop: '25px' }}>
              <Col span={24}>
                <Form.Item
                  label={t('Type', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'conditiontype')}
                  required={false}>
                  <Controller
                    name="conditiontype"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect {...field} options={CONDITION_TYPE_OPTIONS} />
                    )}
                  />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  label={t('Operator', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'operator')}
                  required={false}>
                  <Controller
                    name="operator"
                    control={control}
                    render={({ field }) => (
                      <>
                        {OPERATOR_TYPE_OPTIONS.length > 4 ? (
                          <CustomSelect {...field} options={OPERATOR_TYPE_OPTIONS} />
                        ) : (
                          <CustomRadioButtons {...field} options={OPERATOR_TYPE_OPTIONS} />
                        )}
                      </>
                    )}
                  />
                </Form.Item>
              </Col>

              {watch('conditiontype') == '0' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Host groups', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'groupids')}
                      required={true}>
                      <Controller
                        name="groupids"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithCheckModal
                            {...field}
                            options={HOST_GROUP_OPTIONS}
                            mode="multiple"
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '1' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Hosts', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'hostids')}
                      required={true}>
                      <Controller
                        name="hostids"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithFilter
                            {...field}
                            mode="multiple"
                            options={HOST_OPTIONS}
                            label={t('Hosts', { ns: 'monitoring' }) as string}
                            filter={{
                              filterName: t('Host groups'),
                              filterDataName: 'groups',
                              filterValueName: 'groupid',
                              filterOptions: HOST_GROUP_OPTIONS || [],
                              multiple: false
                            }}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '2' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Triggers', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'triggerids')}
                      required={true}>
                      <Controller
                        name="triggerids"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithFilter
                            {...field}
                            mode="multiple"
                            options={TRIGGER_OPTIONS}
                            label={t('Triggers', { ns: 'monitoring' }) as string}
                            columns={[
                              {
                                title: t('Name'),
                                dataIndex: ['data', 'description'],
                                render: (description) => {
                                  return <>{description}</>;
                                },
                                width: '50%'
                              },
                              {
                                title: t('Severity'),
                                dataIndex: ['data', 'priority'],
                                render: (severity) => <SeverityTag severity={severity} />
                              },
                              {
                                title: t('Status'),
                                dataIndex: ['data', 'status'],
                                render: (status) => {
                                  switch (status) {
                                    case '0':
                                      return (
                                        <Typography.Text type="success">
                                          {t('Enabled', { ns: 'monitoring' })}
                                        </Typography.Text>
                                      );
                                    case '1':
                                      return (
                                        <Typography.Text type="danger">
                                          {t('Disabled', { ns: 'monitoring' })}
                                        </Typography.Text>
                                      );
                                  }
                                }
                              }
                            ]}
                            filter={{
                              filterName: t('Hosts'),
                              filterDataName: 'hosts',
                              filterValueName: 'hostid',
                              filterOptions: HOST_OPTIONS || [],
                              multiple: false,
                              defaultFilterValue: HOST_OPTIONS?.[0].value
                            }}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '3' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Value', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'value')}
                      required={true}>
                      <Controller
                        name="value"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '4' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Severity', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'severity')}
                      required={true}>
                      <Controller
                        name="severity"
                        control={control}
                        render={({ field }) => (
                          <CustomRadioButtons {...field} options={SEVERITY_OPTIONS} />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '6' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Value', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'value')}
                      required={true}>
                      <Controller
                        name="value"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '13' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Templates', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'templateids')}
                      required={true}>
                      <Controller
                        name="templateids"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithFilter
                            {...field}
                            options={TEMPLATE_OPTIONS}
                            label={t('Templates', { ns: 'monitoring' }) as string}
                            mode="multiple"
                            filter={{
                              filterName: t('Host groups'),
                              filterDataName: 'groups',
                              filterValueName: 'groupid',
                              filterOptions: HOST_OPTIONS || [],
                              multiple: false
                            }}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '25' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Tag', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'tag')}
                      required={true}>
                      <Controller
                        name="tag"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '26' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Tag', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'tag')}
                      required={true}>
                      <Controller
                        name="tag"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      label={t('Value', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'value')}
                      required={true}>
                      <Controller
                        name="value"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '7' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Value', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'value')}
                      required={true}>
                      <Controller
                        name="value"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '21' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Discovery object', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'discovery_object')}
                      required={true}>
                      <Controller
                        name="discovery_object"
                        control={control}
                        render={({ field }) => (
                          <>
                            <CustomRadioButtons {...field} options={DISCOVERY_OBJECT_OPTIONS} />
                          </>
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '19' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Discovery check', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'dcheckids')}
                      required={true}>
                      <Controller
                        name="dcheckids"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithCheckModal
                            {...field}
                            mode="multiple"
                            options={DISCOVERY_CHECK_OPTIONS}
                            label={t('Discovery check', { ns: 'monitoring' }) as string}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '18' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Discovery rules', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'druleids')}
                      required={true}>
                      <Controller
                        name="druleids"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithCheckModal
                            {...field}
                            mode="multiple"
                            options={DISCOVERY_RULE_OPTIONS}
                            label={t('Discovery rules', { ns: 'monitoring' }) as string}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '10' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Discovery status', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'discovery_status')}
                      required={true}>
                      <Controller
                        name="discovery_status"
                        control={control}
                        render={({ field }) => (
                          <>
                            <CustomRadioButtons {...field} options={DISCOVERY_STATUS_OPTIONS} />
                          </>
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '20' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Proxy', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'proxyid')}
                      required={true}>
                      <Controller
                        name="proxyid"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithCheckModal
                            {...field}
                            options={PROXY_OPTIONS}
                            label={t('Proxy', { ns: 'monitoring' }) as string}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '12' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Value', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'value')}
                      required={false}>
                      <Controller
                        name="value"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '9' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Value', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'value')}
                      required={true}>
                      <Controller
                        name="value"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '8' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Service type', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'service_type')}
                      required={true}>
                      <Controller
                        name="service_type"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect {...field} options={SERVICE_TYPE_OPTIONS} />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '11' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Value', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'value')}
                      required={true}>
                      <Controller
                        name="value"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {(watch('conditiontype') == '22' || watch('conditiontype') == '24') && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Value', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'value')}
                      required={true}>
                      <Controller
                        name="value"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('conditiontype') == '23' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Event type', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'event_type')}
                      required={true}>
                      <Controller
                        name="event_type"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect {...field} options={EVENT_TYPE_OPTIONS} />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              <Col span={24}>
                <Form.Item style={{ marginTop: '20px' }}>
                  <Flex justify="end" gap={'middle'}>
                    <CustomButton
                      htmlType="button"
                      onClick={() => {
                        closeAddModal();
                        handleReset();
                      }}>
                      {t('Cancel')}
                    </CustomButton>
                    <CustomButton type="primary" htmlType="submit">
                      {defaultValues ? t('Edit') : t('Add')}
                    </CustomButton>
                  </Flex>
                </Form.Item>
              </Col>
            </Row>
          </>
        </Form>
      </Modal>
    </Flex>
  );
};

export default Conditions;
