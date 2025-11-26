// components/trigger/ExpressionForm.tsx
import React, { useState } from 'react';
import { Button, Card, Col, Row, Space, Typography, message } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { useFormContext } from 'react-hook-form';
import ExpressionConstructorModal from './ExpressionConstructorModal'; // Pastda beraman

const { Text } = Typography;

const ExpressionForm: React.FC = () => {
  const { setValue, watch } = useFormContext();
  const expression = watch('expression') || '';
  const recovery_expression = watch('recovery_expression') || '';
  const recovery_mode = watch('recovery_mode');

  const [modalOpen, setModalOpen] = useState<'problem' | 'recovery' | null>(null);

  const handleInsert = (newExpr: string) => {
    const current = modalOpen === 'problem' ? expression : recovery_expression;
    const fullExpr = current ? `${current} and ${newExpr}` : newExpr;
    if (modalOpen === 'problem') {
      setValue('expression', fullExpr, { shouldDirty: true });
    } else {
      setValue('recovery_expression', fullExpr, { shouldDirty: true });
    }
    message.success("Condition qo'shildi");
    setModalOpen(null);
  };

  return (
    <>
      {/* Problem Expression */}
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Card
            size="small"
            title={
              <Space>
                <Text strong>Expression</Text>
                <Button
                  size="small"
                  type="primary"
                  icon={<EditOutlined />}
                  onClick={() => setModalOpen('problem')}>
                  Constructor
                </Button>
              </Space>
            }>
            <div
              style={{
                background: '#f5f5f5',
                padding: 16,
                borderRadius: 6,
                fontFamily: 'Monaco, Consolas, monospace',
                minHeight: 80,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-all'
              }}>
              {expression || <Text type="secondary">Expression kiritilmagan...</Text>}
            </div>
          </Card>
        </Col>
      </Row>

      {/* Recovery Expression */}
      {recovery_mode === '1' && (
        <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
          <Col span={24}>
            <Card
              size="small"
              title={
                <Space>
                  <Text strong>Recovery expression</Text>
                  <Button
                    size="small"
                    type="primary"
                    icon={<EditOutlined />}
                    onClick={() => setModalOpen('recovery')}>
                    Constructor
                  </Button>
                </Space>
              }>
              <div
                style={{
                  background: '#e6f7e6',
                  padding: 16,
                  borderRadius: 6,
                  fontFamily: 'Monaco, Consolas, monospace',
                  minHeight: 80,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-all'
                }}>
                {recovery_expression || (
                  <Text type="secondary">Recovery expression kiritilmagan...</Text>
                )}
              </div>
            </Card>
          </Col>
        </Row>
      )}

      {/* Modal */}
      <ExpressionConstructorModal
        open={modalOpen !== null}
        onClose={() => setModalOpen(null)}
        onInsert={handleInsert}
        type={modalOpen || 'problem'}
      />
    </>
  );
};

export default ExpressionForm;
