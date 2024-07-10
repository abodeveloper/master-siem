import { Tabs } from 'antd';
import React from 'react';

const { TabPane } = Tabs;

type Props = {};

const GuiPage: React.FC<Props> = () => {
  const onChange = (key: string) => {
    console.log(key);
  };

  return (
    <div>
      <Tabs defaultActiveKey="1" onChange={onChange}>
        <TabPane tab="Tab 1" key="1">
          <div>
            <h2>Content of Tab Pane 1</h2>
            <p>Additional content for Tab 1.</p>
          </div>
        </TabPane>
        <TabPane tab="Tab 2" key="2">
          <div>
            <h2>Content of Tab Pane 2</h2>
            <p>Additional content for Tab 2.</p>
          </div>
        </TabPane>
        <TabPane tab="Tab 3" key="3">
          <div>
            <h2>Content of Tab Pane 3</h2>
            <p>Additional content for Tab 3.</p>
          </div>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default GuiPage;
