import { SaveOutlined } from '@ant-design/icons';
import { Flex, Table, Typography } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import useOptions from 'hooks/api/useOptions';
import { get } from 'lodash';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import ReactToPrint from 'react-to-print';

const { Title } = Typography;

interface PropsInterface {
  DATA_COLUMNS: any;
  defaultFilters: any;
}

const CveReport: React.FC<PropsInterface> = ({ DATA_COLUMNS, defaultFilters }) => {
  const componentRef = useRef();

  const { t } = useTranslation();

  const { data, loading } = useOptions({
    method: 'nmap.cvss_details',
    params: { ...defaultFilters }
  });

  return (
    <div>
      <ReactToPrint
        pageStyle={`@page {
                                                    size: 100% 100%;
                                                    height: auto;
                                                    margin: 20px;
                                                    padding: 0px;
                                                    
                                              
                                                  }
                                                  body {
                                                   
                                                    margin: 20px;
                                                    padding: 0px;
                                                  }
                                              `}
        bodyClass="print"
        trigger={() => (
          <CustomButton disabled={loading} icon={<SaveOutlined />} type="primary" size="large">
            {t('Export', { ns: 'monitoring' })}
          </CustomButton>
        )}
        content={() => componentRef.current || null}
      />
      <div style={{ display: 'none' }}>
        <div ref={componentRef} sx={{ background: 'white', height: '100vh' }}>
          <Flex gap={'25px'} vertical align="center">
            <Title level={4}>
              {t('Common Vulnerabilities and Exposures (CVES)', { ns: 'monitoring' })} (
              {data.length})
            </Title>
            <Table
              rowKey={'id'}
              columns={DATA_COLUMNS}
              dataSource={data}
              loading={loading}
              pagination={false}
            />
          </Flex>
        </div>
      </div>
    </div>
  );
};

export default CveReport;
