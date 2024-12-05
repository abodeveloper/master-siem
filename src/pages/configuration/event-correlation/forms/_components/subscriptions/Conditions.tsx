import { Button, Flex, Modal, Table, Typography } from 'antd';
import { HostGroupMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import useOptions from 'hooks/api/useOptions';
import { t } from 'i18next';
import { get } from 'lodash';
import { useEffect, useState } from 'react';
import { getLabelFromValue } from 'utils/helper';
import ConditionsForm from './ConditionsForm';
const Conditions = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
  const [data, setData] = useState<any[]>(defaultData);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);

  // useEffect(() => {
  //   setData(defaultData);
  // }, [defaultData]);

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setIsModalVisible(true);
  };

  const handleDelete = (index: number) => {
    setData((prevData) => prevData.filter((_, i) => i !== index));
  };

  const handleSubmit = (values: any) => {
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
      title: t('Type', { ns: 'reports' }),
      dataIndex: 'type',
      render: (name: string, item: Record<string, any>) => {

        const type = get(item, 'type');
        const operator = get(item, 'operator');
        const groupid = get(item, 'groupid');
        const oldtag = get(item, 'oldtag');
        const newtag = get(item, 'newtag');
        const tag = get(item, 'tag');
        const value = get(item, 'value');

        switch (type) {
          case '0':
          case '1':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {getLabelFromValue(CONDITION_TYPE_OPTIONS, type)}{' '}
                {getLabelFromValue(OPERATOR_TYPE_OPTIONS, operator)} {tag}
              </Typography.Text>
            );
          case '2':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {getLabelFromValue(CONDITION_TYPE_OPTIONS, type)}{' '}
                {getLabelFromValue(OPERATOR_TYPE_OPTIONS, operator)}{' '}
                <Typography.Text italic>
                  {getLabelFromValue(HOST_GROUP_OPTIONS, groupid)}
                </Typography.Text>
              </Typography.Text>
            );
          case '3':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {t('Value of old event tag')} <Typography.Text italic>{oldtag}</Typography.Text>{' '}
                {getLabelFromValue(OPERATOR_TYPE_OPTIONS, type)} {t('value of new event tag')}{' '}
                <Typography.Text italic>{newtag}</Typography.Text>
              </Typography.Text>
            );
          case '4':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {t('Value of old event tag')} <Typography.Text italic>{tag}</Typography.Text>{' '}
                {getLabelFromValue(OPERATOR_TYPE_OPTIONS, type)}{' '}
                <Typography.Text italic>{value}</Typography.Text>
              </Typography.Text>
            );
          case '5':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {t('Value of new event tag')} <Typography.Text italic>{tag}</Typography.Text>{' '}
                {getLabelFromValue(OPERATOR_TYPE_OPTIONS, type)}{' '}
                <Typography.Text italic>{value}</Typography.Text>
              </Typography.Text>
            );
        }
      }
    },
    {
      title: t('Actions', { ns: 'reports' }),
      width: '100px',
      render: (_, record: any, index: number) => (
        <Flex gap={'middle'}>
          <Button size="small" onClick={() => handleEdit(index)}>
            {t('Edit')}
          </Button>
          <Button size="small" danger onClick={() => handleDelete(index)}>
            {t('Delete')}
          </Button>
        </Flex>
      )
    }
  ];

  const OPERATOR_TYPE_OPTIONS = [
    { label: t('equals'), value: '0' },
    { label: t('does not equal'), value: '1' },
    { label: t('contains'), value: '2' },
    { label: t('does not contain'), value: '3' }
  ];

  const CONDITION_TYPE_OPTIONS = [
    { label: t('Old event tag name'), value: '0' },
    { label: t('New event tag name'), value: '1' },
    { label: t('New event host group'), value: '2' },
    { label: t('Event tag pair'), value: '3' },
    { label: t('Old event tag value'), value: '4' },
    { label: t('New event tag value'), value: '5' }
  ];

  const { options: HOST_GROUP_OPTIONS } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: {},
    options: { label: 'name', value: 'groupid' }
  });

  useEffect(() => {
    const updatedData = [...data];
    setValue('conditions', updatedData);
  }, [data]);

  return (
    <Flex vertical gap={'large'}>
      <Table
        columns={columns}
        bordered={true}
        dataSource={data}
        rowKey="usrgrpid"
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
        width={450}
        open={isModalVisible}
        footer={null}
        onCancel={closeAddModal}>
        <ConditionsForm
          defaultValues={editingIndex !== null ? data[editingIndex] : null}
          readOnly={false}
          onSubmit={handleSubmit}
          onCancel={closeAddModal}
          CONDITION_TYPE_OPTIONS={CONDITION_TYPE_OPTIONS}
          OPERATOR_TYPE_OPTIONS={OPERATOR_TYPE_OPTIONS}
          HOST_GROUP_OPTIONS={HOST_GROUP_OPTIONS}
        />
      </Modal>
    </Flex>
  );
};

export default Conditions;
