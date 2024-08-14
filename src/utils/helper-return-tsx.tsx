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
