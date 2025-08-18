import type { SelectProps } from 'antd';
import { Button, Divider, Flex, Form, Modal, Select, Space } from 'antd';
import React, { useState } from 'react';
import { Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

export interface CustomAutoCompleteProps {
  size?: 'small' | 'middle' | 'large';
  mode?: 'multiple' | 'tags';
  showSearch?: boolean;

  options: SelectProps['options'];
  filterOptions: SelectProps['options'];
  filterLabel: string;
  filterArrayName: string;
  filterName: string;

  label?: string;
  control?: any;
  errors?: any;
  name: string;
  wrapperCol?: object;
  labelCol?: object;
  placeholder?: string;
  required?: boolean;
  onChange?: any;
}

const CustomAutoCompleteWithFilter: React.FC<CustomAutoCompleteProps> = ({
  label = '',
  size = 'large',
  showSearch = true,
  placeholder = 'Select',
  required = false,
  options,
  onChange,

  filterOptions,
  filterLabel,
  filterArrayName,
  filterName,

  ...rest
}) => {

  const { t } = useTranslation();

  const [modalOpen, setModalOpen] = useState(false);

  const [my_options, setMyOptions] = useState<SelectProps['options']>(options);

  const handleFilter = (value: string, option: any) => {
    if (value == undefined) {
      setMyOptions(options);
    } else {
      const filteredOptions: SelectProps['options'] = options?.filter((item) =>
        item[`${filterArrayName}`].some((a: any) => a[`${filterName}`] == value)
      );
      setMyOptions(filteredOptions);
    }
  };

  return (
    <>
      <Form.Item
        label={label}
        labelCol={rest.labelCol}
        wrapperCol={rest.wrapperCol}
        validateStatus={rest.errors[rest.name] ? 'error' : ''}
        help={rest.errors[rest.name]?.message}
        required={required}>
        <Controller
          {...rest}
          name={rest.name}
          control={rest.control}
          render={({ field }) => (
            <Space.Compact style={{ width: '100%' }}>
              <Select
                {...field}
                {...rest}
                size={size}
                allowClear={true}
                autoClearSearchValue={true}
                placeholder={placeholder}
                style={{ width: '100%' }}
                virtual={false}
                placement={'topLeft'}
                showSearch={showSearch}
                onChange={(values, option) => {
                  field.onChange(values);
                  if (onChange) onChange(values, option);
                }}
                options={my_options}
              />
              <Button type="primary" onClick={() => setModalOpen(true)}>
                Filter
              </Button>
            </Space.Compact>
          )}
        />
      </Form.Item>
      <Modal
        title={t("Filter")}
        centered
        open={modalOpen}
        onOk={() => setModalOpen(false)}
        onCancel={() => setModalOpen(false)}>
        <Flex align="center" style={{ padding: '8px 0px 0px 0px' }}>
          <Form.Item label={filterLabel} style={{ width: '100%' }}>
            <Select
              size={'large'}
              allowClear={true}
              autoClearSearchValue={true}
              style={{ width: '100%' }}
              virtual={false}
              showSearch
              placeholder="Select"
              optionFilterProp="label"
              onChange={handleFilter}
              options={filterOptions}
            />
          </Form.Item>
        </Flex>
        <Divider style={{ margin: '8px 0' }} />
      </Modal>
    </>
  );
};

export default CustomAutoCompleteWithFilter;

// const httpHosts = () =>
//   request.post('host.get', {
//     output: 'extend',
//     selectGroups: 'extend'
//   });

// const httpHostGroups = () =>
//   request.post('hostgroup.get', {
//     output: 'extend'
//   });

// const [hosts, setHosts] = useState();
// const [hostGroups, setHostGroups] = useState();

// useEffect(() => {
//   (async () => {
//     const host: any = await httpHosts();
//     const hostGroups: any = await httpHostGroups();

//     setHosts(host.map((i: any) => ({ label: i.host, value: i.hostid, groups: i.groups })));
//     setHostGroups(hostGroups.map((i: any) => ({ label: i.name, value: i.groupid })));
//   })();
// }, []);

{
  /* <CustomAutoCompleteWithFilter
  mode={'multiple'}
  options={hosts}
  filterOptions={hostGroups}
  filterLabel={'Host groups'}
  filterArrayName={'groups'}
  filterName={'groupid'}
  label="Type"
  name="type"
  control={control}
  errors={errors}
  required={true}
/>; */
}
