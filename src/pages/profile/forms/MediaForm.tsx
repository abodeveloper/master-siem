import { Col, Row } from 'antd';
import { get } from 'lodash';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import Media from '../_components/media/Media';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const MediaForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const defaultValues = getValues();

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={15}>
              <Media setValue={setValue} defaultData={get(defaultValues, 'medias', [])} />
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default MediaForm;
