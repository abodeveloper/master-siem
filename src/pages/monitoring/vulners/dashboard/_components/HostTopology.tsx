import { Flex, Table, Tooltip, Typography } from 'antd';
import { get } from 'lodash';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Tree from 'react-d3-tree';
import { useTranslation } from 'react-i18next';
import styled, { useTheme } from 'styled-components';
import useHostTopology from '../hooks/useHostTopology';
import CardWrapper from './CardWrapper';

import { DesktopOutlined, LaptopOutlined } from '@ant-design/icons';

interface Host {
  ip: string;
  host_status?: {
    state?: string;
    open_ports?: number;
    filtered_ports?: number;
    closed_ports?: number;
  };
  child_hosts?: Host[];
}

interface Props {}

const transformToD3Tree = (host: Host): any => {
  const name = host?.ip || 'Unknown IP';
  const children = host?.child_hosts?.filter(Boolean).map(transformToD3Tree);

  return {
    name,
    attributes: {
      ip: host?.ip,
      state: host?.host_status?.state,
      closed_ports: host?.host_status?.closed_ports,
      filtered_ports: host?.host_status?.filtered_ports,
      open_ports: host?.host_status?.open_ports
    },
    children: children?.length ? children : undefined
  };
};

const TreeWrapper = styled.div`
  .node__root > circle {
    fill: ${({ theme }) => theme.colors.nodeRoot};
  }
  .node__branch > circle {
    fill: ${({ theme }) => theme.colors.nodeBranch};
  }
  .node__leaf > circle {
    fill: ${({ theme }) => theme.colors.nodeLeaf};
  }
  .link__to-leaf {
    stroke: ${({ theme }) => theme.colors.linkToLeaf};
    stroke-width: 0.5px;
  }
  .link__to-branch {
    stroke: ${({ theme }) => theme.colors.linkToBranch};
    stroke-width: 2px;
  }
`;

const HostTopology: React.FC<Props> = () => {
  const { t } = useTranslation();
  const { data, isLoading } = useHostTopology();

  const theme = useTheme();

  const treeContainer = useRef<HTMLDivElement>(null);
  const treeRef = useRef<any>(null);

  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [translate, setTranslate] = useState({ x: 0, y: 0 });

  const treeData = useMemo(() => {
    if (!data?.parent_host || data.parent_host.length === 0) return null;
    return transformToD3Tree(data.parent_host[0]);
  }, [data]);

  // O'lchamni aniqlab, boshlang‘ich markazni sozlaymiz
  useEffect(() => {
    if (treeContainer.current) {
      const { width, height } = treeContainer.current.getBoundingClientRect();
      setDimensions({ width, height });
      setTranslate({ x: width / 2, y: height / 4 });
    }
  }, [treeContainer.current, data]);

  // Nodeni bosganda markazga olib kelish
  const handleNodeClick = (nodeData: any) => {
    const scale = treeRef.current?.state?.transform?.k || 1;

    const x = dimensions.width / 2 - nodeData.__rd3t.x * scale;
    const y = dimensions.height / 2 - nodeData.__rd3t.y * scale;

    setTranslate({ x, y });
  };

 const renderCustomNodeElement = ({ nodeDatum, toggleNode }) => {

   const DATA = [
     {
       parameter: t('IP', { ns: 'monitoring' }),
       value: <Typography.Text>{get(nodeDatum, 'attributes.ip')}</Typography.Text>
     },
     {
       parameter: t('State', { ns: 'monitoring' }),
       value: <Typography.Text>{get(nodeDatum, 'attributes.state')}</Typography.Text>
     },
     {
       parameter: t('Closed ports', { ns: 'monitoring' }),
       value: <Typography.Text>{get(nodeDatum, 'attributes.closed_ports')}</Typography.Text>
     },
     {
       parameter: t('Filtered ports', { ns: 'monitoring' }),
       value: <Typography.Text>{get(nodeDatum, 'attributes.filtered_ports')}</Typography.Text>
     },
     {
       parameter: t('Open ports', { ns: 'monitoring' }),
       value: <Typography.Text>{get(nodeDatum, 'attributes.open_ports')}</Typography.Text>
     }
   ];
  
    const DATA_COLUMNS = [
      {
        title: t('Parameter', { ns: 'monitoring' }),
        dataIndex: 'parameter'
      },
      {
        title: t('Value', { ns: 'monitoring' }),
        dataIndex: 'value'
      }
    ];

   // Atributlarni tooltip uchun formatlash
   const tooltipContent = (
     <div>
       <Table
         rowKey={'parameter'}
         columns={DATA_COLUMNS}
         dataSource={DATA}
         loading={isLoading}
         pagination={false}
         showHeader={false}
         title={() => t('Host status')}
       />
     </div>
   );

   const IconWrapper = styled.div<{isParent: boolean}>`
     font-size: 50px;
     color: ${({ theme, isParent }) => isParent ? theme.colors.nodeRoot : theme.colors.nodeBranch};
   `;
   const IconComponent = nodeDatum.children ? DesktopOutlined : LaptopOutlined;

   return (
     <g>
       <foreignObject x={-50} y={-20} width={100} height={100}>
         <Tooltip title={tooltipContent} placement="top" color="transparent">
           <Flex vertical align="center" justify="center" gap={'0px'}>
             <IconWrapper isParent={nodeDatum.children ? true : false}>
               <IconComponent onClick={() => toggleNode()} />
             </IconWrapper>
             <Typography.Title level={5}>{nodeDatum.name}</Typography.Title>
           </Flex>
         </Tooltip>
       </foreignObject>
     </g>
   );
 };

  return (
    <div style={{ height: '700px' }}>
      <CardWrapper
        title={t('Host topology', { ns: 'monitoring' })}
        description={t('Network nodes and their relationships', { ns: 'monitoring' })}
        loading={isLoading}>
        <TreeWrapper ref={treeContainer} style={{ width: '100%', height: '100%' }}>
          {treeData && (
            <Tree
              ref={treeRef}
              data={treeData}
              zoom={1}
              orientation="vertical"
              translate={translate}
              collapsible
              pathFunc="diagonal"
              zoomable
              onNodeClick={handleNodeClick}
              enableLegacyTransitions={true}
              initialDepth={2}
              depthFactor={200}
              transitionDuration={1000}
              rootNodeClassName="node__root"
              branchNodeClassName="node__branch"
              leafNodeClassName="node__leaf"
              pathClassFunc={({ source, target }) =>
                target.children ? 'link__to-branch' : 'link__to-leaf'
              }
              renderCustomNodeElement={renderCustomNodeElement}
            />
          )}
        </TreeWrapper>
      </CardWrapper>
    </div>
  );
};

export default HostTopology;
