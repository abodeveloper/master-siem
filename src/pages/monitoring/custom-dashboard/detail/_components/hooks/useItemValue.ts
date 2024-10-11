import ApiService from 'api/ApiService';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useQuery } from 'react-query';

interface WidgetData {
  fields: {
    value: string;
    name: string;
    type: string;
  }[];
}

interface UseHookResult {
  data: any;
  isSuccess: boolean;
  isLoading: boolean;
}

const prepareData = (data: any[]): any[] => {
  // Ma'lumotlarni tayyorlash lozim bo'lsa shu yerda qiling
  return data;
};

const useItemValue = (widgetData: WidgetData): UseHookResult => {
  const fields = get(widgetData, 'fields', []);

  // 'rf_rate' ni topish, default qiymati 60 soniya
  const rf_rate = Number(fields.find((item) => item.name === 'rf_rate')?.value) || 60;

  const itemid = fields.find((item) => item.name === 'itemid')?.value;

  const {
    data: itemData = [],
    isLoading: isItemLoading,
    isSuccess: isItemSuccess
  } = useQuery(
    ['item-data', itemid],
    () =>
      ApiService.AnyRequest('item.get', {
        output: 'extend',
        selectHosts: 'extend',
        itemids: itemid
      }),
    { enabled: !!itemid }
  );

  // 'history.get' parametrlari
  const historyParams = useMemo(() => {
    if (!itemData || itemData.length === 0) return null;

    const valueType = get(itemData[0], 'value_type', 3);

    return {
      output: 'extend',
      itemids: itemid,
      history: valueType,
      sortfield: 'clock',
      sortorder: 'DESC',
      limit: 1
    };
  }, [itemid, itemData]);

  const {
    data: historyData = [],
    isLoading: isHistoryLoading,
    isSuccess: isHistorySuccess
  } = useQuery(
    ['item-history', historyParams],
    () => ApiService.AnyRequest('history.get', historyParams),
    {
      enabled: !!historyParams, // Faqat agar 'historyParams' mavjud bo'lsa query ishlaydi
      refetchInterval: rf_rate * 1000 // millisekundlar
    }
  );

  // Ma'lumotlarni tayyorlash
  const preparedData = useMemo(
    () => prepareData(isHistorySuccess ? (historyData as unknown as any[]) : []),
    [isHistorySuccess, historyData]
  );

  return {
    data: { valueData: preparedData[0], itemData: itemData[0] },
    isSuccess: isHistorySuccess,
    isLoading: isItemLoading || isHistoryLoading
  };
};

export default useItemValue;
