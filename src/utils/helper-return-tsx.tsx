import { ReactNode } from 'react';
import { Skeleton } from 'antd';

export function renderItemWithLoading(item: ReactNode, loading: boolean, width: number = 100) {
  return loading ? (
    <>
      <Skeleton.Input style={{ width }} active size="small" />
    </>
  ) : (
    item
  );
}

export const formatString = (input: string): ReactNode => {
  // Tablarni 4 bo'sh joyga almashtirish (HTMLda ko'rsatilganidek)
  let formattedString = input?.replace(/\t/g, '&nbsp;&nbsp;&nbsp;&nbsp;');

  // Yangi qatorlar va satr oxirlarini <br /> bilan almashtirish
  formattedString = formattedString.replace(/(\r\n|\n|\r)/g, '<br />');

  return <div dangerouslySetInnerHTML={{ __html: formattedString }} />;
};
