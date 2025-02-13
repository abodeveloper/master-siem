import type { SelectProps } from 'antd';
import { Button, Checkbox, Flex, Modal, Select, Space, Table } from 'antd';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

export interface CustomSelectProps extends Omit<SelectProps, 'options' | 'onChange' | 'value'> {
  options: { label: string; value: string }[] | undefined;
  value?: string | string[];
  label?: string;
  onChange?: (values: string | string[]) => void;
}

const StyledTable = styled(Table)`
  .ant-table .ant-table-header {
    border-radius: 0px !important;
  }

  .ant-table-container table > thead > tr:first-child > *:last-child {
    border-start-end-radius: 0px !important;
  }

  .ant-table-container table > thead > tr:first-child > *:first-child {
    border-start-start-radius: 0px !important;
  }
`;

const CustomSelectWithFilter: React.FC<CustomSelectProps> = ({
  size = 'large',
  label = 'Select',
  placeholder = 'Search',
  options = [],
  value,
  mode,
  onChange,
  ...rest
}) => {
  const { t } = useTranslation();
  const multiple = mode === 'multiple';

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [tempSelectedValues, setTempSelectedValues] = useState<string[]>([]);

  // ✅ Tashqaridan kelayotgan value ga mos ravishda state yangilanadi
  useEffect(() => {
    setSelectedValues(Array.isArray(value) ? value : value ? [value] : []);
  }, [value]);

  const handleSelectChange = (values: string | string[]) => {
    const newValue = multiple ? (values as string[]) : (values as string);
    setSelectedValues(multiple ? (values as string[]) : newValue ? [newValue] : []);
    onChange?.(newValue);
  };

  const openModal = () => {
    setTempSelectedValues([...selectedValues]);
    setModalOpen(true);
  };

  const toggleSelection = (checkedValue: string) => {
    if (multiple) {
      setTempSelectedValues((prev) =>
        prev.includes(checkedValue)
          ? prev.filter((v) => v !== checkedValue)
          : [...prev, checkedValue]
      );
    } else {
      setSelectedValues([checkedValue]);
      onChange?.(checkedValue);
      setModalOpen(false);
    }
  };

  const toggleSelectAll = () => {
    if (tempSelectedValues.length === options.length) {
      setTempSelectedValues([]);
    } else {
      setTempSelectedValues(options.map((opt) => opt.value));
    }
  };

  const handleModalOk = () => {
    setSelectedValues(tempSelectedValues);
    onChange?.(multiple ? tempSelectedValues : tempSelectedValues[0] || '');
    setModalOpen(false);
  };

  const handleModalCancel = () => {
    setTempSelectedValues([...selectedValues]);
    setModalOpen(false);
  };

  const columns = [
    multiple && {
      title: (
        <Checkbox
          checked={tempSelectedValues.length === options.length && options.length > 0}
          indeterminate={
            tempSelectedValues.length > 0 && tempSelectedValues.length < options.length
          }
          onChange={toggleSelectAll}
        />
      ),
      dataIndex: 'select',
      render: (_: any, record: { value: string }) => (
        <Checkbox
          checked={tempSelectedValues.includes(record.value)}
          onClick={(e) => e.stopPropagation()}
          onChange={() => toggleSelection(record.value)}
        />
      ),
      width: 30
    },
    {
      title: 'Name',
      dataIndex: 'label'
    }
  ].filter(Boolean);

  return (
    <>
      <Space.Compact block>
        <Select
          mode={mode}
          size={size}
          allowClear
          autoClearSearchValue
          showSearch
          virtual={false}
          optionFilterProp="label"
          placeholder={placeholder}
          value={multiple ? selectedValues : selectedValues[0] || undefined}
          onChange={handleSelectChange}
          options={options}
          {...rest}
        />
        <Button type="primary" size={size} onClick={openModal}>
          {t('Select')}
        </Button>
      </Space.Compact>

      <Modal
        title={label || t('Select')}
        centered
        open={modalOpen}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText={t('Select')}
        cancelText={t('Cancel')}
        okButtonProps={{ size: size, type: 'primary' }}
        cancelButtonProps={{ size: size }}
        width={600}
        maskClosable={false}
        destroyOnClose>
        <Flex style={{ padding: '25px 0 10px 0' }}>
          <StyledTable
            rowKey="value"
            columns={columns}
            dataSource={options}
            pagination={false}
            scroll={{ y: '50vh' }}
            onRow={(record) => ({
              onClick: () => toggleSelection(record.value),
              style: { cursor: 'pointer' }
            })}
          />
        </Flex>
      </Modal>
    </>
  );
};

export default CustomSelectWithFilter;
