import { Button, Flex, Modal, Table, Typography } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import { t } from 'i18next';
import { get } from 'lodash';
import { useEffect, useState } from 'react';
import { getLabelFromValue } from 'utils/helper';
import PeriodsForm from './PeriodsForm';
const TimePeriods = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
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
    //alert(index);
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
      title: t('Period type', { ns: 'reports' }),
      dataIndex: 'timeperiod_type',
      render: (name: string, item: Record<string, any>) => {
        const timeperiod_type = get(item, 'timeperiod_type');

        switch (timeperiod_type) {
          case '0':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {getLabelFromValue(TIMEPERIOD_TYPE_OPTIONS, timeperiod_type)}
              </Typography.Text>
            );
          case '2':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {getLabelFromValue(TIMEPERIOD_TYPE_OPTIONS, timeperiod_type)}
              </Typography.Text>
            );
          case '3':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {getLabelFromValue(TIMEPERIOD_TYPE_OPTIONS, timeperiod_type)}
              </Typography.Text>
            );
          case '4':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {getLabelFromValue(TIMEPERIOD_TYPE_OPTIONS, timeperiod_type)}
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

  const TIMEPERIOD_TYPE_OPTIONS = [
    { label: t('One time only'), value: '0' },
    { label: t('Daily'), value: '2' },
    { label: t('Weekly'), value: '3' },
    { label: t('Monthly'), value: '4' }
  ];

  useEffect(() => {
    const updatedData = [...data];
    setValue('timeperiods', updatedData);
  }, [data]);

  return (
    <Flex vertical gap={'large'}>
      <Table
        columns={columns}
        bordered={true}
        dataSource={data}
        rowKey="timeperiod_type"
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
        <PeriodsForm
          defaultValues={editingIndex !== null ? data[editingIndex] : null}
          readOnly={false}
          onSubmit={handleSubmit}
          onCancel={closeAddModal}
          TIMEPERIOD_TYPE_OPTIONS={TIMEPERIOD_TYPE_OPTIONS}
        />
      </Modal>
    </Flex>
  );
};

export default TimePeriods;
