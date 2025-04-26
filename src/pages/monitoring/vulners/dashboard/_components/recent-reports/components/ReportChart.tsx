import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';

const ReportChart = () => {
  const option = {
    //title: { text: 'Stacked Line' },
    tooltip: { trigger: 'axis' },
    legend: { show: false }, // ❌ Legend'ni yashirish
    grid: { left: 0, right: 20, top: 10, bottom: 30, containLabel: true },
    toolbox: { show: false },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    yAxis: { type: 'value' },
    series: [
      {
        name: 'Email',
        type: 'line',
        stack: 'Total',
        data: [120, 132, 101, 134, 490, 230, 210],
        itemStyle: { color: '#924FE8' } // 🔴 Qizil
      },
      {
        name: 'Union Ads',
        type: 'line',
        stack: 'Total',
        data: [220, 182, 191, 234, 290, 330, 310],
        itemStyle: { color: '#F48E2F' }
      },
      {
        name: 'Video Ads',
        type: 'line',
        stack: 'Total',
        data: [150, 232, 401, 154, 190, 330, 410],
        itemStyle: { color: '#E6483D' }
      }
    ]
  };

  return <CustomReactEchart option={option} style={{ height: '400px' }} />;
};

export default ReportChart;
