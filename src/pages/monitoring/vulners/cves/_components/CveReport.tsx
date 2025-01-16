import { SaveOutlined } from '@ant-design/icons';
import { Flex, Spin, Table, Typography } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import ReactToPrint from 'react-to-print';

const { Title } = Typography;

interface PropsInterface {
  DATA_COLUMNS: any;
  defaultFilters: any;
}

const CveReport: React.FC<PropsInterface> = ({ DATA_COLUMNS, defaultFilters }) => {
  const componentRef = useRef<HTMLDivElement>(null); // componentRef uchun HTMLDivElement tipi
  const buttonRef = useRef<any>(null); // buttonRef uchun ReactToPrintProps tipi
  const { t } = useTranslation();
  const [isEnabled, setIsEnabled] = useState(false); // So'rovni boshlash holati

  const {
    data = [],
    isLoading,
    isRefetching,
    isFetching,
    refetch,
    ...rest
  } = useQuery({
    queryKey: ['nmap', { ...defaultFilters }],
    queryFn: () => ApiService.AnyRequest('nmap.cvss_details', { ...defaultFilters }),
    enabled: isEnabled,
    onSuccess: (data) => {
      printContent();
    }
  });

  const handlePrint = async () => {
    if (isEnabled) {
      refetch();
    } else {
      setIsEnabled(true); // So'rovni boshlash
    }
  };

  const printContent = () => {
    if (buttonRef.current) {
      setTimeout(() => {
        buttonRef.current?.handlePrint(); // buttonRef.current mavjudligini tekshirish
      }, 1000);
    }
  };

  return (
    <div>
      <CustomButton
        disabled={isLoading || isRefetching}
        icon={<SaveOutlined />}
        onClick={handlePrint}
        type="primary"
        size="large">
        {isLoading || isRefetching ? (
          <Flex gap={'middle'} align="center">
            <Spin size="small" />
            <div>{t('Export', { ns: 'monitoring' })}</div>
          </Flex>
        ) : (
          t('Export', { ns: 'monitoring' })
        )}
      </CustomButton>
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
        }`}
        bodyClass="print"
        trigger={() => <button style={{ display: 'none' }}>Print</button>}
        content={() => componentRef.current}
        ref={buttonRef} // buttonRef ni ReactToPrint ga ulash
        onAfterPrint={() => setIsEnabled(false)}
      />
      <div style={{ display: 'none' }}>
        <div
          ref={componentRef} // componentRef ni div ga ulash
          style={{ background: 'white', height: '100vh' }}>
          <Flex gap={'25px'} vertical align="center">
            <Title level={4}>
              {t('Common Vulnerabilities and Exposures (CVES)', { ns: 'monitoring' })} (
              {data?.length || 0})
            </Title>
            <Table
              rowKey={'id'}
              columns={DATA_COLUMNS}
              dataSource={data || []}
              loading={isLoading || isRefetching}
              pagination={false}
            />
          </Flex>
        </div>
      </div>
    </div>
  );
};

export default CveReport;
