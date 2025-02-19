import type { SelectProps } from 'antd';
import { Button, Checkbox, Flex, Form, Modal, Radio, Select, Space, Table, TableProps } from 'antd';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import CustomSelectWithCheckModal from '../custom-select-wtih-check-modal/CustomSelectWithCheckModal';

export interface CustomSelectProps extends Omit<SelectProps, 'options' | 'onChange' | 'value'> {
  options?: { label: string; value: string | number; data?: Record<string, any> }[];
  value?: string | string[];
  label?: string | null;
  onChange?: (values: string | string[]) => void;
  columns?: TableProps<{ label: string; value: string }>['columns'];
  modalWidth?: string | number;
  filter: {
    filterName: string;
    filterOptions: { label: string; value: string | number }[];
    filterDataName: string;
    filterValueName: string;
    multiple?: boolean;
    defaultFilterValue?: string | string[];
  };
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
  columns,
  onChange,
  modalWidth = 600,
  filter,
  ...rest
}) => {
  const { t } = useTranslation();
  const multiple = mode === 'multiple';

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [tempSelectedValues, setTempSelectedValues] = useState<string[]>([]);
 // const [filterValue, setFilterValue] = useState<string[] | string>();
   const [filterValue, setFilterValue] = useState<string[] | string>(
     filter.defaultFilterValue || []
   );

  useEffect(() => {
    setSelectedValues(Array.isArray(value) ? value : value ? [value] : []);
  }, [value]);

   useEffect(() => {
     setFilterValue(filter.defaultFilterValue || []);
   }, [filter.defaultFilterValue]);

  const filteredOptions = filterValue?.length
    ? options.filter((option) =>
        option.data?.[filter?.filterDataName]?.some((item: { [key: string]: string }) =>
          filterValue.includes(item[filter.filterValueName])
        )
      )
    : options;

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
    if (tempSelectedValues.length === filteredOptions.length) {
      setTempSelectedValues([]);
    } else {
      setTempSelectedValues(filteredOptions.map((opt) => opt.value));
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

  const defaultColumns: TableProps<{ label: string; value: string }>['columns'] = [
    {
      title: multiple ? (
        <Checkbox
          checked={
            tempSelectedValues.length === filteredOptions.length && filteredOptions.length > 0
          }
          indeterminate={
            tempSelectedValues.length > 0 && tempSelectedValues.length < filteredOptions.length
          }
          onChange={toggleSelectAll}
        />
      ) : null,
      dataIndex: 'select',
      render: (_: any, record) =>
        multiple ? (
          <Checkbox
            checked={tempSelectedValues.includes(record.value)}
            onClick={(e) => e.stopPropagation()}
            onChange={() => toggleSelection(record.value)}
          />
        ) : (
          <Radio
            checked={selectedValues.includes(record.value)}
            onClick={(e) => e.stopPropagation()}
            onChange={() => toggleSelection(record.value)}
          />
        ),
      width: 30
    },
    ...(columns ?? [
      {
        title: t('Name'),
        dataIndex: 'label'
      }
    ])
  ];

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
        //centered
        open={modalOpen}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText={t('Select')}
        cancelText={t('Cancel')}
        okButtonProps={{ size: size, type: 'primary' }}
        cancelButtonProps={{ size: size }}
        width={modalWidth}
        maskClosable={false}
        destroyOnClose>
        <Flex vertical align="center" gap={'25px'} style={{ padding: '15px 0 10px 0' }}>
          {filter && (
            <Form layout="vertical" style={{ width: '100%' }}>
              <Form.Item label={filter.filterName}>
                <CustomSelectWithCheckModal
                  label={filter.filterName}
                  mode={filter.multiple ? 'multiple' : undefined}
                  allowClear
                  options={filter.filterOptions}
                  value={filterValue}
                  onChange={(value: string | string[]) => setFilterValue(value)}
                  size="middle"
                />
              </Form.Item>
            </Form>
          )}
          <StyledTable
            size="small"
            rowKey="value"
            //@ts-ignore
            columns={defaultColumns}
            dataSource={filteredOptions}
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
