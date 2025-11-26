// components/trigger/ZabbixExpressionConstructor.tsx
import React, { useState } from 'react';
import { Modal, Select, Input, Button, Space, Row, Col, message } from 'antd';

const { Option } = Select;

// Real loyihada item.get orqali keladi
const TEMPLATES_WITH_ITEMS = [
  {
    template: 'eset for log',
    items: [
      {
        key: 'log[/var/log/eset_protect.log,"Detected ARP cache poisoning attack",UTF-8]',
        name: 'eset for log: Detected ARP cache poisoning attack'
      },
      {
        key: 'log[/var/log/eset_protect.log,"Failed password",UTF-8]',
        name: 'eset for log: Failed password'
      }
    ]
  },
  {
    template: 'Template OS Linux',
    items: [
      { key: 'system.cpu.load[percpu,avg1]', name: 'CPU load average' },
      { key: 'vfs.fs.size[/,pfree]', name: 'Free space on /' }
    ]
  }
];

const FUNCTIONS = ['last()', 'count()', 'avg()', 'min()', 'max()', 'regexp()', 'str()'];

interface Props {
  open: boolean;
  onClose: () => void;
  onInsert: (expr: string) => void;
}

const ZabbixExpressionConstructor: React.FC<Props> = ({ open, onClose, onInsert }) => {
  const [template, setTemplate] = useState('eset for log');
  const [itemKey, setItemKey] = useState(TEMPLATES_WITH_ITEMS[0].items[0].key);
  const [func, setFunc] = useState('last()');
  const [lastCount, setLastCount] = useState('#3'); // #3, #5, #10
  const [timeShift, setTimeShift] = useState(''); // now-1h, now-6h
  const [pattern, setPattern] = useState('');
  const [operator, setOperator] = useState('=');
  const [value, setValue] = useState('0');

  const currentItems = TEMPLATES_WITH_ITEMS.find((t) => t.template === template)?.items || [];

  const buildExpression = () => {
    const base = `${func.replace(/\(\)$/, '')}(/${template}/${itemKey}`;

    let params = '';
    if (func === 'last()' && lastCount) {
      params = `,${lastCount}`;
    }
    if (func === 'count()') {
      if (pattern) params += `,"${pattern}"`;
      if (lastCount) params += `,${lastCount}`;
      if (timeShift) params += `,${timeShift}`;
    }
    if (['avg()', 'min()', 'max()'].includes(func) && timeShift) {
      params = `,${timeShift}`;
    }

    const full = params ? `${base}${params})` : `${base})`;
    return `${full}${operator}${value}`;
  };

  const handleInsert = () => {
    const expr = buildExpression();
    onInsert(expr);
    onClose();
  };

  return (
    <Modal title="Condition" open={open} onCancel={onClose} width={900} footer={null}>
      <Row gutter={16}>
        <Col span={24}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <div>
              <strong>Item</strong>
            </div>
            <Select
              style={{ width: '100%' }}
              value={template}
              onChange={(val) => {
                setTemplate(val);
                setItemKey(
                  TEMPLATES_WITH_ITEMS.find((t) => t.template === val)?.items[0].key || ''
                );
              }}>
              {TEMPLATES_WITH_ITEMS.map((t) => (
                <Option key={t.template} value={t.template}>
                  {t.template}
                </Option>
              ))}
            </Select>

            <Select
              style={{ width: '100%', marginTop: 8 }}
              value={itemKey}
              onChange={setItemKey}
              showSearch>
              {currentItems.map((it) => (
                <Option key={it.key} value={it.key}>
                  {it.name}
                </Option>
              ))}
            </Select>
          </Space>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 16 }}>
        <Col span={8}>
          <div>
            <strong>Function</strong>
          </div>
          <Select style={{ width: '100%' }} value={func} onChange={setFunc}>
            {FUNCTIONS.map((f) => (
              <Option key={f} value={f}>
                {f}
              </Option>
            ))}
          </Select>
        </Col>

        {func === 'last()' && (
          <Col span={8}>
            <div>Last of (T)</div>
            <Input
              value={lastCount}
              onChange={(e) => setLastCount(e.target.value)}
              placeholder="#3"
            />
          </Col>
        )}

        {(func === 'last()' ||
          func === 'count()' ||
          ['avg()', 'min()', 'max()'].includes(func)) && (
          <Col span={8}>
            <div>Time shift</div>
            <Input
              value={timeShift}
              onChange={(e) => setTimeShift(e.target.value)}
              placeholder="now-1h"
            />
          </Col>
        )}

        {func === 'count()' && (
          <Col span={24} style={{ marginTop: 16 }}>
            <div>Pattern</div>
            <Input
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="error"
            />
          </Col>
        )}
      </Row>

      <Row style={{ marginTop: 16 }}>
        <Col span={8}>
          <div>Result</div>
          <Space>
            <Select value={operator} onChange={setOperator}>
              <Option value="=">=</Option>
              <Option value=">">&gt;</Option>
              <Option value="<">&lt;</Option>
              <Option value="<>">≠</Option>
            </Select>
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              style={{ width: 120 }}
            />
          </Space>
        </Col>
      </Row>

      <Space style={{ marginTop: 24 }}>
        <Button type="primary" onClick={handleInsert}>
          Insert
        </Button>
        <Button onClick={onClose}>Cancel</Button>
      </Space>

      <div
        style={{
          marginTop: 20,
          padding: 16,
          background: '#f5f5f5',
          borderRadius: 6,
          fontFamily: 'monospace'
        }}>
        <strong>Result:</strong>
        <br />
        {buildExpression()}
      </div>
    </Modal>
  );
};

export default ZabbixExpressionConstructor;
