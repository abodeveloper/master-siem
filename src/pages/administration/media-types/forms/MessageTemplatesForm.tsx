import { Col, Flex, Form, Row } from 'antd';
import { get } from 'lodash';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import MessageTemplates from './message-templates/MessageTemplates';

// Define props interface
interface Props {
  readOnly?: boolean;
  defaultValues?: object;
}

const MessageTemplatesForm: React.FC<Props> = ({ readOnly, defaultValues }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={12}>
          <Form.Item label={t('Message templates', { ns: 'administration' })} required={false}>
            <Flex vertical gap={'large'}>
              <MessageTemplates
                setValue={setValue}
                defaultData={get(defaultValues, 'message_templates', [])}
              />
            </Flex>
          </Form.Item>
        </Col>
      </Row>
    </>
  );
};

export default MessageTemplatesForm;
