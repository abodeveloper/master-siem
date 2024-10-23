import { get } from 'lodash';
import 'react-grid-layout/css/styles.css';
import { useTranslation } from 'react-i18next';
import 'react-resizable/css/styles.css';
//@ts-ignore
import { Responsive, WidthProvider } from 'react-grid-layout';
import WidgetManager from './WidgetManager';

const ResponsiveReactGridLayout = WidthProvider(Responsive);

interface PropsInterface {
  dashboard: any;
  setDashboard: any;
  pageIndex: number;
  widgets: any[];
  isEdit: boolean;
  setIsEdit: any;
  rangeDate: {
    time_from: string | number;
    time_till: string | number;
  }
}

const PageWidgets: React.FC<PropsInterface> = ({
  dashboard,
  setDashboard,
  pageIndex,
  widgets,
  isEdit,
  setIsEdit,
  rangeDate
}) => {
  const { t } = useTranslation();

  const handleLayoutChange = (newLayout: any) => {
    const submitData: any = {
      ...dashboard,
      pages: get(dashboard, 'pages', []).map((page: any, index: number) => {
        if (index === pageIndex) {
          // pageIndex ga mos kelgan page'ni yangilash
          return {
            ...page,
            widgets: get(page, 'widgets', []).map((widget: any, widgetIndex: number) => ({
              ...widget,
              x: Number(newLayout[widgetIndex].x), // Har bir widget uchun yangi 'x' qiymatini o'rnatish
              y: Number(newLayout[widgetIndex].y), // Agar kerak bo'lsa, 'y' qiymatini ham o'zgartirish
              width: Number(newLayout[widgetIndex].w), // Agar kerak bo'lsa, 'w' (width) qiymatini ham o'zgartirish
              height: Number(newLayout[widgetIndex].h) // Agar kerak bo'lsa, 'h' (height) qiymatini ham o'zgartirish
            }))
          };
        }
        // pageIndex mos kelmasa, avvalgi page'ni qaytarish
        return page;
      })
    };

    const { uuid, ...rest } = submitData;

    setDashboard(rest);
  };

  return (
    <>
      <ResponsiveReactGridLayout
        className="layout"
        onLayoutChange={handleLayoutChange}
        isDroppable={isEdit}
        isRearrangeable={isEdit}
        isResizable={isEdit}
        cols={{ lg: 24, md: 24, sm: 24, xs: 24, xxs: 24 }}
        resizeHandles={['se', 'sw', 'ne', 'nw', 'e', 'w', 'n', 's']}
        rowHeight={32}
        containerPadding={[0, 0]}
        width={24}
        height={64}
        draggableHandle=".title">
        {widgets.map((item, widgetIndex) => (
          <div
            key={widgetIndex}
            data-grid={{
              x: Number(item?.x),
              y: Number(item?.y),
              w: Number(item?.width),
              h: Number(item?.height),
              minW: 1,
              maxW: 24,
              minH: 2,
              maxH: 32,
              static: !isEdit
            }}>
            <WidgetManager
              widgetData={item}
              pageIndex={pageIndex}
              widgetIndex={widgetIndex}
              dashboard={dashboard}
              setDashboard={setDashboard}
              isEdit={isEdit}
              setIsEdit={setIsEdit}
              rangeDate={rangeDate}
            />
          </div>
        ))}
      </ResponsiveReactGridLayout>
    </>
  );
};

export default PageWidgets;
