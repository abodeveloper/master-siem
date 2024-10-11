import { get } from 'lodash';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface PropsInterface {
  widgetData: {
    name: string;
    type: string;
    fields: {
      value: string;
      name: string;
      type: string;
    }[];
  };
}

const URL: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  const fields = get(widgetData, 'fields', []);

  const url = fields.find((item: any) => item.name === 'url')?.value;

  return (
    <>
      <iframe
        src={url}
        width="100%"
        height="415px"
        title={get(widgetData, 'name')}
        style={{ border: 'none' }}
      />
    </>
  );
};

export default URL;
