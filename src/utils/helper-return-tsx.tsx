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

export const formatString = (input: string, appendDots = false): ReactNode => {
  let formattedString = input?.replace(/\t/g, '&nbsp;&nbsp;&nbsp;&nbsp;');
  formattedString = formattedString.replace(/(\r\n|\n|\r)/g, '<br />');

  if (appendDots) {
    formattedString += '...';
  }

  return <span dangerouslySetInnerHTML={{ __html: formattedString }} />;
};
