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

const prepareData = (historyData: any[], itemData: any[]): any[] => {
  // History data uchun tegishli itemlarni qidiramiz va ma'lumotlarni birlashtiramiz
  return historyData.map((historyItem) => {
    const relatedItem = itemData.find((item) => item.itemid === historyItem.itemid);

    // Agar relatedItem mavjud bo'lsa, boshqa parametrlarni ham qo'shamiz
    return {
      ...historyItem, // History data'dan kelgan ma'lumot
      item: {
        ...relatedItem
      }
    };
  });
};

const useGraphClassic = (widgetData: WidgetData): UseHookResult => {
  const fields = get(widgetData, 'fields', []);

  // 'rf_rate' ni topish, default qiymati 60 soniya
  const rf_rate = Number(fields.find((item) => item.name === 'rf_rate')?.value) || 60;

  const graphid = fields.find((item) => item.name === 'graphid')?.value;

  // Birinchi qadam: graph.get so'rovi orqali graphData olish
  const {
    data: graphData = [],
    isLoading: isGraphLoading,
    isSuccess: isGraphSuccess
  } = useQuery(
    ['graph-data', graphid],
    () =>
      ApiService.AnyRequest('graph.get', {
        output: 'extend',
        selectItems: 'extend', // Graphga tegishli itemlarni tanlaymiz
        graphids: graphid
      }),
    { enabled: !!graphid }
  );

  // 'graphData' ichidan itemid larni yig'ib olish
  const itemids = useMemo(() => {
    return graphData.length > 0
      ? graphData[0]?.items.map((item: any) => item.itemid) // graphData[0] ichidagi itemid lar
      : [];
  }, [graphData]);

  // Ikkinchi qadam: item.get so'rovi orqali item ma'lumotlarini olish
  const {
    data: itemData = [],
    isLoading: isItemLoading,
    isSuccess: isItemSuccess
  } = useQuery(
    ['item-data', itemids],
    () =>
      ApiService.AnyRequest('item.get', {
        output: 'extend',
        selectHosts: 'extend',
        itemids: itemids
      }),
    { enabled: !!itemids.length } // itemid lar mavjud bo'lsa so'rov amalga oshiriladi
  );

  // Har bir itemid uchun history ma'lumotini olish
  const fetchHistoryForItem = (itemid: string) => {
    const relatedItem = itemData.find((item) => item.itemid === itemid);

    if (!relatedItem) return Promise.resolve([]); // Agar item mavjud bo'lmasa, bo'sh array qaytariladi

    const valueType = relatedItem.value_type || 3; // Tegishli itemdan value_type olamiz

    return ApiService.AnyRequest('history.get', {
      output: 'extend',
      itemids: [itemid],
      history: valueType,
      sortfield: 'clock',
      sortorder: 'DESC',
      limit: 25
    });
  };

  // Uchinchi qadam: history.get so'rovi orqali history ma'lumotlarini olish
  const {
    data: historyData = [],
    isLoading: isHistoryLoading,
    isSuccess: isHistorySuccess
  } = useQuery(
    ['item-history', itemids],
    async () => {
      const allHistoryData = await Promise.all(
        itemids.map((itemid) => fetchHistoryForItem(itemid)) // Har bir itemid uchun alohida so'rov yuboramiz
      );
      return allHistoryData.flat(); // Natijalarni birlashtiramiz
    },
    {
      enabled: !!itemData.length, // Faqat agar 'itemData' mavjud bo'lsa query ishlaydi
      refetchInterval: rf_rate * 1000 // millisekundlar
    }
  );

  // Ma'lumotlarni tayyorlash va clock bo'yicha tartiblash
  const preparedData = useMemo(() => {
    const combinedData = isHistorySuccess ? prepareData(historyData as any[], itemData) : [];

    // clock maydoni bo'yicha tartiblash
    return combinedData.sort((a, b) => b.clock - a.clock);
  }, [isHistorySuccess, historyData, itemData]);

  return {
    data: { valueData: preparedData, graphData: graphData }, // graphData va valueData qaytaramiz
    isSuccess: isHistorySuccess,
    isLoading: isItemLoading || isHistoryLoading || isGraphLoading
  };
};

export default useGraphClassic;
