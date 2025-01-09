import { Button, Flex, Modal, Table } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import { t } from 'i18next';
import { useEffect, useMemo, useState } from 'react';
import { getLabelFromValue } from 'utils/helper';
import TemplateForm from './TemplateForm';

const MessageTemplates = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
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
      render: (value: string) => {
        return <>{getLabelFromValue(MESSAGE_TYPE_OPTIONS, value)}</>;
      }
    },
    {
      title: t('Template', { ns: 'reports' }),
      dataIndex: 'message',
      render: (value: string) => {
        return <>{value}</>;
      }
    },
    {
      title: t('Actions', { ns: 'reports' }),
      width: '100px',
      render: (_: any, record: any, index: number) => (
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

  const MESSAGE_TYPE_OPTIONS = useMemo(
    () => [
      {
        label: t('Problem', { ns: 'administration' }),
        value: '1',
        subject: 'Problem: {EVENT.NAME}',
        message: `Problem started at {EVENT.TIME} on {EVENT.DATE}
Problem name: {EVENT.NAME}
Host: {HOST.NAME}
Severity: {EVENT.SEVERITY}
Operational data: {EVENT.OPDATA}
Original problem ID: {EVENT.ID}
{TRIGGER.URL}`
      },
      {
        label: t('Problem recovery', { ns: 'administration' }),
        value: '2',
        subject: 'Resolved in {EVENT.DURATION}: {EVENT.NAME}',
        message: `Problem has been resolved at {EVENT.RECOVERY.TIME} on {EVENT.RECOVERY.DATE}
Problem name: {EVENT.NAME}
Problem duration: {EVENT.DURATION}
Host: {HOST.NAME}
Severity: {EVENT.SEVERITY}
Original problem ID: {EVENT.ID}
{TRIGGER.URL}`
      },
      {
        label: t('Problem update', { ns: 'administration' }),
        value: '3',
        subject: 'Updated problem in {EVENT.AGE}: {EVENT.NAME}',
        message: `{USER.FULLNAME} {EVENT.UPDATE.ACTION} problem at {EVENT.UPDATE.DATE} {EVENT.UPDATE.TIME}.
{EVENT.UPDATE.MESSAGE}

Current problem status is {EVENT.STATUS}, age is {EVENT.AGE}, acknowledged: {EVENT.ACK.STATUS}.`
      },
      {
        label: t('Service', { ns: 'administration' }),
        value: '4',
        subject: 'Service "{SERVICE.NAME}" problem: {EVENT.NAME}',
        message: `Service problem started at {EVENT.TIME} on {EVENT.DATE}
Service problem name: {EVENT.NAME}
Service: {SERVICE.NAME}
Severity: {EVENT.SEVERITY}
Original problem ID: {EVENT.ID}
Service description: {SERVICE.DESCRIPTION}

{SERVICE.ROOTCAUSE}`
      },
      {
        label: t('Service recovery', { ns: 'administration' }),
        value: '5',
        subject: 'Service "{SERVICE.NAME}" resolved in {EVENT.DURATION}: {EVENT.NAME}',
        message: `Service "{SERVICE.NAME}" has been resolved at {EVENT.RECOVERY.TIME} on {EVENT.RECOVERY.DATE}
Problem name: {EVENT.NAME}
Problem duration: {EVENT.DURATION}
Severity: {EVENT.SEVERITY}
Original problem ID: {EVENT.ID}
Service description: {SERVICE.DESCRIPTION}`
      },
      {
        label: t('Service update', { ns: 'administration' }),
        value: '6',
        subject:
          'Changed "{SERVICE.NAME}" service status to {EVENT.UPDATE.SEVERITY} in {EVENT.AGE}',
        message: `Changed "{SERVICE.NAME}" service status to {EVENT.UPDATE.SEVERITY} at {EVENT.UPDATE.DATE} {EVENT.UPDATE.TIME}.
Current problem age is {EVENT.AGE}.
Service description: {SERVICE.DESCRIPTION}

{SERVICE.ROOTCAUSE}`
      },
      {
        label: t('Discovery', { ns: 'administration' }),
        value: '7',
        subject: 'Discovery: {DISCOVERY.DEVICE.STATUS} {DISCOVERY.DEVICE.IPADDRESS}',
        message: `Discovery rule: {DISCOVERY.RULE.NAME}

Device IP: {DISCOVERY.DEVICE.IPADDRESS}
Device DNS: {DISCOVERY.DEVICE.DNS}
Device status: {DISCOVERY.DEVICE.STATUS}
Device uptime: {DISCOVERY.DEVICE.UPTIME}

Device service name: {DISCOVERY.SERVICE.NAME}
Device service port: {DISCOVERY.SERVICE.PORT}
Device service status: {DISCOVERY.SERVICE.STATUS}
Device service uptime: {DISCOVERY.SERVICE.UPTIME}`
      },
      {
        label: t('Autoregistration', { ns: 'administration' }),
        value: '8',
        subject: '',
        message: ''
      },
      {
        label: t('Internal problem', { ns: 'administration' }),
        value: '9',
        subject: '',
        message: ''
      },
      {
        label: t('Internal problem recovery', { ns: 'administration' }),
        value: '10',
        subject: '',
        message: ''
      }
    ],
    []
  );

  useEffect(() => {
    const updatedData = [...data];
    setValue('message_templates', updatedData);
  }, [data]);

  const filteredOptions = useMemo(() => {
    const editingType = editingIndex !== null ? data[editingIndex].type : null;
    return MESSAGE_TYPE_OPTIONS.filter((item) => {
      return item.value === editingType || !data.some((d) => d.type === item.value);
    });
  }, [MESSAGE_TYPE_OPTIONS, data, editingIndex]);

  const defaultValues = useMemo(() => {
    return editingIndex !== null ? data[editingIndex] : null;
  }, [editingIndex, data]);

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
        <TemplateForm
          defaultValues={defaultValues}
          readOnly={false}
          onSubmit={handleSubmit}
          onCancel={closeAddModal}
          MESSAGE_TYPE_OPTIONS={filteredOptions}
        />
      </Modal>
    </Flex>
  );
};

export default MessageTemplates;
