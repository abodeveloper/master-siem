import SiemGraph from 'components/siem-graphs/SiemGraph';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { get } from 'lodash';
import useGraphData from 'hooks/api/useGraphData';
import useItemData from 'hooks/api/useItemData';
import ItemGraph from 'components/siem-graphs/ItemGraph';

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
  rangeDate: {
    time_from: string | number;
    time_till: string | number;
  };
}

const GraphClassic: React.FC<PropsInterface> = ({ widgetData, rangeDate }) => {
  const { t } = useTranslation();

  const fields = get(widgetData, 'fields', []);

  // rf_rate'ni topish, default 60 soniya
  const rf_rate = Number(fields.find((item) => item.name === 'rf_rate')?.value) || 60;
  const source_type = fields.find((item) => item.name === 'source_type')?.value || '0';

  const graphid = fields.find((item) => item.name === 'graphid')?.value;
  const itemid = fields.find((item) => item.name === 'itemid')?.value;

  let data: any, isLoading: boolean;

  if (source_type == '0' && graphid) {
    // useGraphData chaqirish
    ({ data, isLoading } = useGraphData(graphid, rf_rate, rangeDate));
  } else if (source_type == '1' && itemid) {
    // useItemData chaqirish
    ({ data, isLoading } = useItemData(itemid, rf_rate, rangeDate));
  } else {
    // Agar source_type boshqa qiymat bo'lsa, data bo'sh va loading true
    data = [];
    isLoading = true;
  }

  return (
    <>
      {source_type == '0' ? (
        <SiemGraph data={data} isLoading={isLoading} />
      ) : (
        <ItemGraph data={data} isLoading={isLoading} />
      )}
    </>
  );
};

export default GraphClassic;
