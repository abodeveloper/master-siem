import { EditOutlined } from '@ant-design/icons';
import { Col, Flex, Input, InputProps, InputRef, Modal, Row, Typography } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import { get } from 'lodash';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import CustomTextarea from '../custom-textarea/CustomTextarea';

export interface CustomInputProps extends InputProps {}

const StyledElement = styled(Input)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const maxLength = 65535;

const CustomScriptInput = React.forwardRef<InputRef, CustomInputProps>(
  ({ size = 'large', value, onChange, ...rest }, ref) => {
    const { t } = useTranslation();

    const [isModalVisible, setIsModalVisible] = useState(false); // Modalni ochish/yopish uchun state
    const [inputValue, setInputValue] = useState(value); // Input qiymatini saqlash uchun state

    useEffect(() => {
      setInputValue(value); // Inputdagi qiymatni boshlang'ich qiymat sifatida o'rnatish
    }, [value]);

    // Modalni ochish
    const showModal = () => {
      setInputValue(value);
      setIsModalVisible(true);
    };

    // Modalni yopish
    const handleCancel = () => {
      setIsModalVisible(false);
      setInputValue('');
    };

    // Modalda qiymatni saqlash va inputga o'tkazish
    const handleOk = () => {
      setIsModalVisible(false);
      if (onChange) {
        // Yangi qiymatni asosiy inputga o'tkazish
        onChange({
          target: { value: inputValue }
        } as React.ChangeEvent<HTMLInputElement>);
      }
    };

    // Modalda qiymatni o'zgartirish
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setInputValue(e.target.value);
    };

    return (
      <>
        <StyledElement
          size={size}
          value={value}
          {...rest}
          ref={ref}
          maxLength={maxLength}
          placeholder={t('script')}
          addonAfter={<EditOutlined onClick={showModal} style={{ cursor: 'pointer' }} />}
          onClick={showModal}
          style={{ cursor: 'pointer' }}
        />
        <Modal
          title="Javascript"
          open={isModalVisible}
          onOk={handleOk}
          onCancel={handleCancel}
          width={700}
          footer={
            <Flex align="center" justify="space-between">
              <Typography.Text>
                {maxLength - get(inputValue, 'length', 0)} {t('characters remaining')}
                {/* {inputValue} */}
              </Typography.Text>
              <Flex align="center" gap={'5px'}>
                <CustomButton type="default" size={size} onClick={() => handleCancel()}>
                  {t('Cancel')}
                </CustomButton>
                <CustomButton type="primary" size={size} onClick={() => handleOk()}>
                  {t('Apply')}
                </CustomButton>
              </Flex>
            </Flex>
          }>
          <Row gutter={[10, 10]} style={{ marginTop: '20px' }}>
            <Col span={24}>
              <Typography.Text code>{'function (value) {'}</Typography.Text>
            </Col>
            <Col span={24}>
              <CustomTextarea
                value={inputValue}
                size={size}
                //@ts-ignore
                onChange={handleInputChange}
                style={{ fontSize: '12px' }}
                placeholder={'return value'}
                maxLength={maxLength}
                autoSize={{ minRows: 5, maxRows: 15 }}
              />
            </Col>
            <Col span={24}>
              <Typography.Text code>{'}'}</Typography.Text>
            </Col>
          </Row>
        </Modal>
      </>
    );
  }
);

export default CustomScriptInput;
