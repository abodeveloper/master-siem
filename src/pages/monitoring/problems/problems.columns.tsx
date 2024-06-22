import { Tag, type TableProps } from 'antd';
import { ProblemSevertyEnum } from 'enums/problem-severity.enum';
import { get } from 'lodash';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
type ColumnsType = TableProps['columns'];

export const PROBLEMS_COLUMNS: ColumnsType = [
  {
    title: <Trans ns="problems">Time</Trans>,
    dataIndex: 'time',
    width: '10%'
  },
  {
    title: 'Severity',
    dataIndex: 'severity',
    render: (severity) => {
      let typeText = '';
      let color = '';
      switch (Number(severity)) {
        case ProblemSevertyEnum.NotClassfield:
          typeText = 'Not Classfield';
          color = '#97AAB3';
          break;
        case ProblemSevertyEnum.Information:
          typeText = 'Information';
          color = '#7499FF';
          break;
        case ProblemSevertyEnum.Disaster:
          typeText = 'Disaster';
          color = '#E45959';
          break;
        case ProblemSevertyEnum.Average:
          typeText = 'Average';
          color = '#FFA059';
          break;
        case ProblemSevertyEnum.High:
          typeText = 'High';
          color = '#E97659';
          break;
        case ProblemSevertyEnum.Warning:
          typeText = 'Warning';
          color = '#FFC859';
          break;
      }
      return <Tag color={color}>{typeText}</Tag>;
    }
  },
  {
    title: <Trans ns="problems">Recovery Time</Trans>,
    dataIndex: 'status'
  },
  {
    title: <Trans ns="problems">Info</Trans>,
    dataIndex: 'status'
  },
  {
    title: <Trans ns="problems">Host</Trans>,
    dataIndex: 'status'
  },
  {
    title: <Trans ns="problems">Problem</Trans>,
    dataIndex: 'name'
  },
  {
    title: <Trans ns="problems">Duration</Trans>,
    dataIndex: 'status'
  },
  {
    title: <Trans ns="problems">Ask</Trans>,
    dataIndex: 'status'
  },
  {
    title: <Trans ns="problems">Actions</Trans>,
    dataIndex: 'status'
  },
  {
    title: <Trans ns="problems">Tags</Trans>,
    dataIndex: 'tags',
    render: (tags) => (
      <>
        {tags.map((item: any, index: number) => (
          <Tag key={index} style={{ marginBottom: '5px' }}>
            {item.tag}: {item.value}
          </Tag>
        ))}
      </>
    )
  }
];
