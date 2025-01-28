import { FileDoneOutlined } from '@ant-design/icons';
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Modal, Row, Tag, Typography } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import ConditionalButtonWrapper from 'components/molecules/conditional-button-wrapper/ConditionalButtonWrapper';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import jsonpath from 'jsonpath';
import { get, isEmpty } from 'lodash';
import React, { ReactElement, useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Trans, useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { getLabelFromValue, getValidationStatus } from 'utils/helper';
import { formatString } from 'utils/helper-return-tsx';
import * as yup from 'yup';

const StyledElement = styled(Modal)`
  .ant-modal-header {
    .ant-modal-title {
      .anticon {
        color: ${(props) => props.theme.colors.colorPrimary};
        font-size: 20px;
      }
    }
  }
  .ant-modal-body {
    padding: 20px 0;
  }
`;

interface CustomModalConfirmProps {
  trigger?: ReactElement;
  disabled?: boolean;
  items: any[];
  PREPROCESSING_TYPE: { label: string; value: string }[];
  type?: string;
  width?: number;
  watch: any;
}

const PreprocessingTest: React.FC<CustomModalConfirmProps> = ({
  trigger = (
    <CustomButton size="small">
      <Trans>Test</Trans>
    </CustomButton>
  ),
  items = [],
  disabled = false,
  PREPROCESSING_TYPE,
  watch,
  width = 1200
}) => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [results, setResults] = useState<{ type: string; result: string }[]>(items);

  useEffect(() => {
    const result_items = items.map((item) => ({ type: item.type, result: '' }));
    setResults(result_items);
  }, [items]);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    reset();
  };

  const TriggerElement = React.cloneElement(trigger, {
    onClick: showModal,
    disabled
  });

  const validationSchema = yup.object().shape({
    value: yup.string().required(t('Field is required !') as string)
  });

  const resolver = yupResolver(validationSchema);

  const methods = useForm({
    defaultValues: { value: '' },
    resolver
  });

  const {
    reset,
    control,
    formState: { errors },
    handleSubmit: handleFormSubmit
  } = methods;

  const onSubmit = (values: any) => {
    setIsLoading(true);
    const value = get(values, 'value', '');
    const dataResults: any = [];

    items.forEach((item) => {
      const type = get(item, 'type');
      let result = null;
      switch (type) {
        // Regular expression
        case '5':
          function processData(data: string, pattern: string, outputFormat: string) {
            // RegEx dan foydalanish uchun patternni yaratamiz
            const regex = new RegExp(pattern);
            // Ma'lumotlarni pattern asosida qidirish
            const match = data.match(regex);

            if (match) {
              // Agar mos keladigan qism topilsa, outputFormat ni ishlatamiz
              let result = outputFormat;
              // match[1], match[2], ... larni outputFormat ga almashtiramiz
              for (let i = 1; i < match.length; i++) {
                // \1, \2, ... ni mos keladigan qiymatlar bilan almashtiramiz
                result = result.replace(new RegExp(`\\\\${i}`, 'g'), match[i]);
              }
              return result;
            } else {
              return false;
            }
          }
          const pattern = get(item, 'param1', '');
          const output = get(item, 'param2', '');

          result = processData(value, pattern, output);

          dataResults.push({
            ...item,
            result: result
          });
          break;
        // Replace
        case '25':
          function replaceString(data: string, searchString: string, replacement: string) {
            // searchString ni RegEx ga aylantiramiz (agar kerak bo'lsa)
            const regex = new RegExp(searchString, 'g'); // 'g' flagi bilan barcha mos keladigan qismlarni almashtiramiz
            // Matnni almashtiramiz
            const result = data.replace(regex, replacement);
            return result;
          }
          const search_string = get(item, 'param1', '');
          const replacement = get(item, 'param2', '');

          result = replaceString(value, search_string, replacement);

          dataResults.push({
            ...item,
            result
          });
          break;
        case '4':
          function trimString(data: string, charactersToTrim: string = '') {
            // Agar charactersToTrim kiritilgan bo'lsa, shu belgilarni olib tashlash
            if (charactersToTrim) {
              // Matnning boshi va oxiridagi belgilarni olib tashlash
              const regex = new RegExp(`^[${charactersToTrim}]+|[${charactersToTrim}]+$`, 'g');
              return data.replace(regex, '');
            }
            // Agar charactersToTrim kiritilmagan bo'lsa, faqat bo'sh joylarni olib tashlash
            return data.trim();
          }
          const charactersToTrim = get(item, 'param1', '');
          result = trimString(value, charactersToTrim);
          dataResults.push({
            ...item,
            result
          });
          break;
        // Right trim
        case '2':
          function rightTrimString(data: string, charactersToTrim: string = '') {
            // Agar charactersToTrim kiritilgan bo'lsa, shu belgilarni olib tashlash
            if (charactersToTrim) {
              // Matnning oxiridagi belgilarni olib tashlash
              const regex = new RegExp(`[${charactersToTrim}]+$`, 'g');
              return data.replace(regex, '');
            }
            // Agar charactersToTrim kiritilmagan bo'lsa, faqat bo'sh joylarni olib tashlash
            return data.replace(/\s+$/, '');
          }
          const charactersToTrimRight = get(item, 'param1', '');
          result = rightTrimString(value, charactersToTrimRight);
          dataResults.push({
            ...item,
            result
          });
          break;
        // Left trim
        case '3':
          function leftTrimString(data: string, charactersToTrim: string = '') {
            // Agar charactersToTrim kiritilgan bo'lsa, shu belgilarni olib tashlash
            if (charactersToTrim) {
              // Matnning boshidagi belgilarni olib tashlash
              const regex = new RegExp(`^[${charactersToTrim}]+`, 'g');
              return data.replace(regex, '');
            }
            // Agar charactersToTrim kiritilmagan bo'lsa, faqat bo'sh joylarni olib tashlash
            return data.replace(/^\s+/, '');
          }
          const charactersToTrimLeft = get(item, 'param1', '');
          result = leftTrimString(value, charactersToTrimLeft);
          dataResults.push({
            ...item,
            result
          });
          break;
        // XPath
        case '11':
          function extractXMLNode(xmlData: string, xpathExpression: string) {
            // XML ma'lumotlarini pars qilish
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(xmlData, 'text/xml');

            // XPath so'rovini bajarish
            const result = document.evaluate(
              xpathExpression, // XPath so'rovi
              xmlDoc, // XML hujjati
              null, // Namespace resolver (agar kerak bo'lsa)
              XPathResult.FIRST_ORDERED_NODE_TYPE, // Natija turi (elementni qaytarish uchun)
              null
            );

            // Natijani olish
            const node = result.singleNodeValue;

            // Agar element topilsa, uning tashqi HTML (outerHTML) ni qaytarish
            if (node) {
              return node.outerHTML || new XMLSerializer().serializeToString(node);
            } else {
              return false; // Agar element topilmasa
            }
          }
          const xpath = get(item, 'param1', '');
          result = extractXMLNode(value, xpath);
          dataResults.push({
            ...item,
            result
          });
          break;
        //JSON path
        case '12':
          function extractDataWithJSONPath(jsonData: string, jsonPath: string) {
            try {
              // JSON ma'lumotlarini obyektga aylantirish
              const data = JSON.parse(jsonData);

              // JSONPath ni qo'llash uchun kutubxona (masalan, jsonpath)
              const result = jsonpath.query(data, jsonPath);

              // Agar natija topilsa, birinchi elementni qaytarish
              if (result && result.length > 0) {
                return result[0];
              } else {
                return false; // Agar natija topilmasa
              }
            } catch (error) {
              return false;
            }
          }
          const JSONPATH = get(item, 'param1', '');
          result = extractDataWithJSONPath(value, JSONPATH);
          dataResults.push({
            ...item,
            result
          });
          break;
        //CSV to JSON
        case '24':
          function csvToJson(
            csvString: string,
            separator: string = ',',
            quoteChar: string = '"',
            withHeader: boolean = true
          ): Record<string, string>[] {
            // CSV satrlarini bo'lish
            const rows = csvString.split('\n');

            // Agar ustun nomlarini olish kerak bo'lsa, birinchi qatorni ajratish
            const headers = withHeader ? rows[0].split(separator) : [];

            // Qolgan qatorlarni JSON shaklida formatlash
            const json = rows.slice(withHeader ? 1 : 0).map((row) => {
              const values = row.split(separator);
              const obj: Record<string, string> = {};

              values.forEach((value, index) => {
                // Agar header mavjud bo'lsa, ustun nomlarini ishlatish
                const key = withHeader ? headers[index]?.trim() : `Column${index + 1}`;
                obj[key] = value.replace(new RegExp(quoteChar, 'g'), '').trim(); // Qo'shtirnoqlarni olib tashlash
              });

              return obj;
            });

            return json;
          }

          const param1 = get(item, 'param1', ',');
          const param2 = get(item, 'param2', '"');
          const with_header_row = get(item, 'param3', false);

          result = csvToJson(value, param1, param2, with_header_row);

          dataResults.push({
            ...item,
            result: JSON.stringify(result)
          });
          break;
        //XML to JSON
        case '27':
          function validateAndParseXml(xmlString: string): boolean | object {
            try {
              // XML matnini DOMParser yordamida pars qilish
              const parser = new DOMParser();
              const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

              // Agar XML noto'g'ri bo'lsa, DOMParser xatolarni `parsererror` orqali qaytaradi
              if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
                return false;
              }

              // XML ni JSON ga aylantirish uchun yordamchi funksiya
              function xmlToJson(xml: Node): any {
                let obj: any = {};

                // Elementni qayta ishlash
                if (xml.nodeType === 1) {
                  const element = xml as Element;

                  // Atributlarni qo'shish
                  if (element.attributes.length > 0) {
                    obj['@attributes'] = {};
                    for (let i = 0; i < element.attributes.length; i++) {
                      const attribute = element.attributes[i];
                      obj['@attributes'][attribute.nodeName] = attribute.nodeValue;
                    }
                  }

                  // Farzand elementlarni qayta ishlash
                  if (element.childNodes.length > 0) {
                    for (let i = 0; i < element.childNodes.length; i++) {
                      const child = element.childNodes[i];
                      const nodeName = child.nodeName;

                      if (child.nodeType === 3) {
                        // Text node qiymatini olish
                        const textValue = child.nodeValue?.trim();
                        if (textValue) {
                          obj = textValue;
                        }
                      } else {
                        if (!obj[nodeName]) {
                          obj[nodeName] = xmlToJson(child);
                        } else {
                          if (!Array.isArray(obj[nodeName])) {
                            obj[nodeName] = [obj[nodeName]];
                          }
                          obj[nodeName].push(xmlToJson(child));
                        }
                      }
                    }
                  }
                }

                return obj;
              }

              // XML ni JSON ga aylantirish
              const jsonResult = xmlToJson(xmlDoc.documentElement);

              // JSON natijani qaytarish
              return jsonResult;
            } catch (error) {
              // Xatolik yuz bersa, false qaytariladi
              console.error('Invalid XML:', error);
              return false;
            }
          }

          result = validateAndParseXml(value);

          dataResults.push({
            ...item,
            result: result === false ? result : JSON.stringify(result)
          });
          break;
        //Javascript
        case '21':
          function javascriptResult(parametres: string, value: number) {
            try {
              const funcString = `return function myFunction(value) { ${parametres} };`;

              // Funksiyani yaratib, uni ishlatamiz
              const myFunction = new Function(funcString)();

              // Funksiyani chaqiramiz va natijani qaytaramiz
              return myFunction(value);
            } catch (error) {
              // Xatolik yuzaga kelsa, xatolik haqida xabar berish
              console.error('JavaScript function error:', error);
              return `${error?.message}`;
            }
          }
          const parametres = get(item, 'param1', '');
          result = javascriptResult(parametres, value);
          dataResults.push({
            ...item,
            result: result
          });
          break;
      }
    });
    setResults(dataResults);
    setIsLoading(false);
  };

  const DATA_COLUMNS = useMemo(() => {
    return [
      {
        title: t('Name'),
        dataIndex: 'type',
        width: '20%',
        render: (type: string) => {
          return <>{getLabelFromValue(PREPROCESSING_TYPE, type)}</>;
        }
      },
      {
        title: t('Result'),
        dataIndex: 'result',
        render: (result: string | boolean, item: object) => {
          const error_handler = get(item, 'error_handler');
          const error_handler_params = get(item, 'error_handler_params');
          const on_fail = get(item, 'on_fail');

          return (
            <>
              {result === false ? (
                on_fail == true ? (
                  <Tag color="error">
                    {error_handler == '1' ? (
                      <>{t('Discard value')}</>
                    ) : error_handler == '2' ? (
                      <>{t('Set value to')}</>
                    ) : (
                      <>{t('Set error to')}</>
                    )}{' '}
                    {error_handler_params && (error_handler == '2' || error_handler == '3') && (
                      <>- {error_handler_params}</>
                    )}
                  </Tag>
                ) : (
                  <Typography.Text>{t('Error')}</Typography.Text>
                )
              ) : (
                <Typography.Text>{formatString(String(result))}</Typography.Text>
              )}
            </>
          );
        }
      }
    ];
  }, [t]);

  return (
    <>
      <ConditionalButtonWrapper
        condition={!isEmpty(watch('key_'))}
        message={t('Incorrect value for field "key_": key is empty.') as string}
        children={TriggerElement}
      />
      <StyledElement
        title={
          <Flex align="center" gap="middle">
            <FileDoneOutlined />
            {t('Test item')}
          </Flex>
        }
        open={isModalVisible}
        onCancel={handleCancel}
        width={width}
        footer={null}>
        <Form
          layout="vertical"
          name="create-form"
          size="large"
          onFinish={handleFormSubmit(onSubmit)}>
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Form.Item
                label={t('Value')}
                {...getValidationStatus(errors, 'value')}
                required={true}>
                <Controller
                  name="value"
                  control={control}
                  render={({ field }) => <CustomTextarea {...field} />}
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Flex align="center" justify="end" gap={'middle'}>
                <CustomButton key="cancel" onClick={handleCancel} htmlType="button">
                  {t('Cancel')}
                </CustomButton>
                <CustomButton key="ok" type="primary" htmlType="submit">
                  {t('Test')}
                </CustomButton>
              </Flex>
            </Col>
            <Col span={24}>
              <Form.Item label={t('Preprocessing steps')} required={false}>
                <CustomDataTable
                  rowKey={'id'}
                  columns={DATA_COLUMNS}
                  dataSource={results}
                  loading={isLoading}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </StyledElement>
    </>
  );
};

export default PreprocessingTest;
