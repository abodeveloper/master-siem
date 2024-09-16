import { RiTableAltLine } from '@remixicon/react';
import { useTranslation } from 'react-i18next';
import useMapNetwork from '../hooks/useMapNetwork';
import CardWrapper from './CardWrapper';
import { useEffect, useState } from 'react';
import CustomReactEChart from 'components/atoms/custom-react-echart/CustomReactEchart';
import axios from 'axios';

const MapNetwork = () => {
  const { t } = useTranslation();

  const { data, isLoading } = useMapNetwork();

  const [option, setOption] = useState(null); // Option state to store chart configuration

  useEffect(() => {
    // Fetch data from the API
    const fetchGraphData = async () => {
      try {
        const response = await axios.get(
          'https://echarts.apache.org/examples/data/asset/data/les-miserables.json'
        );
        const graph = response.data;

        // Build the chart options
        const newOption = {
          tooltip: {},
          legend: [
            {
              data: graph.categories.map((a) => a.name)
            }
          ],
          series: [
            {
              name: 'Les Miserables',
              type: 'graph',
              layout: 'none',
              data: graph.nodes,
              links: graph.links,
              categories: graph.categories,
              roam: true,
              label: {
                show: true,
                position: 'right',
                formatter: '{b}'
              },
              labelLayout: {
                hideOverlap: true
              },
              scaleLimit: {
                min: 0.4,
                max: 2
              },
              lineStyle: {
                color: 'source',
                curveness: 0.3
              }
            }
          ]
        };

        // Set the option state
        setOption(newOption);
      } catch (error) {
        console.error('Error fetching graph data:', error);
      }
    };

    fetchGraphData();
  }, []);

  return (
    <CardWrapper
      title={t('Map network', { ns: 'monitoring' })}
      icon={<RiTableAltLine className="icon" />}
      loading={isLoading}>
      {JSON.stringify(data)}

      {option ? <CustomReactEChart option={option} /> : <p>Loading...</p>}
    </CardWrapper>
  );
};

export default MapNetwork;
