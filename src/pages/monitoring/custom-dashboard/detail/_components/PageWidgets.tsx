import { get, isEmpty } from 'lodash';
import GridLayout from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import { useTranslation } from 'react-i18next';
import 'react-resizable/css/styles.css';
//@ts-ignore
import { Responsive, WidthProvider } from 'react-grid-layout';
import { Button, Typography } from 'antd';

const ResponsiveReactGridLayout = WidthProvider(Responsive);

interface PropsInterface {
  dashboard: any;
  setDashboard: any;
  pageIndex: number;
  widgets: any[];
  isEdit: boolean;
}

const PageWidgets: React.FC<PropsInterface> = ({
  dashboard,
  setDashboard,
  pageIndex,
  widgets,
  isEdit
}) => {
  const { t } = useTranslation('monitoring');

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

  const totalHeight = widgets.reduce((maxHeight, widget) => {
    const widgetBottom = Number(widget.y) + Number(widget.height);
    return widgetBottom > maxHeight ? widgetBottom : maxHeight;
  }, 0);

  const findEmptySpace = () => {
    let maxY = 0;
    let minX = 0;

    widgets.forEach((widget) => {
      const widgetBottom = Number(widget.y) + Number(widget.height);
      if (widgetBottom > maxY) {
        maxY = widgetBottom; // eng past 'y' + 'h' topiladi
        minX = Number(widget.x); // o'sha qatorning boshlang'ich 'x' qiymati
      }
    });

    return { x: minX, y: maxY }; // Pastda bo'sh joyga ega qatorni aniqlash
  };

  const emptySpace = findEmptySpace();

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
        style={{ border: '1px solid transparent' }}>
        {widgets.map((item, index) => (
          <div
            style={{
              border: '2px solid black',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            key={index}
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
            <div>
              <Typography.Title level={3}>{item?.type}</Typography.Title>
              <div>
                h: {item?.height}
                <br />
                w: {item?.width}
              </div>
            </div>
          </div>
        ))}

        {/* {totalHeight !== 64 && (
          <div
            style={{
              border: '2px solid black',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            key={'create'}
            data-grid={{
              x: emptySpace.x,
              y: emptySpace.y,
              w: 6,
              h: 6,
              minW: 1,
              maxW: 24,
              minH: 2,
              maxH: 32,
              static: !isEdit
            }}>
            <Typography.Text>
              Barcha widgetlar pastki qismigacha bo'lgan balandlik {totalHeight * 32}px ga teng. 64
              qatorga teng bo'lishi kerak.
            </Typography.Text>
            <br />
            <Button type="primary" onClick={() => console.log('Button bosildi')}>
              Qo'shimcha harakat
            </Button>
          </div>
        )} */}
      </ResponsiveReactGridLayout>
    </>
  );
};

export default PageWidgets;
