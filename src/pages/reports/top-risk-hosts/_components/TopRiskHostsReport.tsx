import { SaveOutlined } from '@ant-design/icons';
import { Dropdown, Flex, Menu, Spin, Table, Typography, message } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import { get } from 'lodash';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import ReactToPrint from 'react-to-print';
import toast from 'services/notification/toast';
import * as XLSX from 'xlsx';

const { Title } = Typography;

interface PropsInterface {
  DATA_COLUMNS: any;
  defaultFilters: any;
}

const TopRiskHostsReport: React.FC<PropsInterface> = ({ DATA_COLUMNS, defaultFilters }) => {
  const componentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<any>(null);
  const { t } = useTranslation();
  const [isEnabled, setIsEnabled] = useState(false);
  const [exportType, setExportType] = useState<'pdf' | 'excel' | null>(null);

  const {
    data = [],
    isLoading,
    isRefetching,
    isFetching,
    refetch
  } = useQuery({
    queryKey: ['top-risk-hosts-report', { ...defaultFilters }],
    queryFn: () => ApiService.AnyRequest('nmap_v2.top_risk_hosts', { ...defaultFilters }),
    enabled: isEnabled,
    onSuccess: (data) => {
      console.log('Query Success - Data:', data); // Debug: Log the data
      if (!data || data.length === 0) {
        message.error(t('No data available to export'));
        setIsEnabled(false);
        return;
      }
      if (exportType === 'pdf') {
        printContent();
      } else if (exportType === 'excel') {
        exportHostsToExcel(get(data, 'data', []));
      }
    },
    onError: (error) => {
      console.error('Query Error:', error); // Debug: Log any errors
      message.error(t('Failed to fetch data for export'));
      setIsEnabled(false);
    }
  });

  const printContent = () => {
    if (buttonRef.current) {
      setTimeout(() => {
        buttonRef.current?.handlePrint();
      }, 1000);
    }
  };

  const exportHostsToExcel = (data: any[]) => {
    const worksheetData = data.map((item) => {
      const row: { [key: string]: any } = {};
      row[t('Host')] = get(item, 'host', '');
      row[t('Name')] = get(item, 'name', '');
      const risk = Number(get(item, 'risk_score', 0));
      row[t('Risk Score')] =
        risk === 0
          ? `${t('None')} - ${risk}`
          : risk <= 39.9
            ? `${t('Low')} - ${risk}`
            : risk <= 69.9
              ? `${t('Medium')} - ${risk}`
              : risk <= 89.9
                ? `${t('High')} - ${risk}`
                : `${t('Critical')} - ${risk}`;
      row[t('Critical CVE Count')] = get(item, 'critical_cve_count', 0);
      row[t('Open Port Count')] = get(item, 'open_port_count', 0);
      return row;
    });

    if (!worksheetData.length) {
      toast.setMessage(t('No data to export to Excel')).setDesc('').error();
      setIsEnabled(false);
      return;
    }

    try {
      const worksheet = XLSX.utils.json_to_sheet(worksheetData);

      // Ustun kengliklari
      worksheet['!cols'] = [
        { wch: 20 }, // Host
        { wch: 20 }, // Name
        { wch: 20 }, // Risk Score
        { wch: 20 }, // Critical CVE Count
        { wch: 20 } // Open Port Count
      ];

      // Sarlavha (header) stillari
      const range = XLSX.utils.decode_range(worksheet['!ref'] || 'A1');
      for (let col = range.s.c; col <= range.e.c; col++) {
        const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
        if (worksheet[cellAddress]) {
          worksheet[cellAddress].s = {
            font: { bold: true, color: { rgb: 'FFFFFF' } }, // Oq rang sarlavha uchun
            fill: { fgColor: { rgb: '4F81BD' } }, // Moviy fon
            alignment: { horizontal: 'center' }
          };
        }
      }

      // Qatorlarga rang qo‘shish (Risk Score ustuni uchun)
      for (let row = 1; row <= range.e.r; row++) {
        const riskCell = XLSX.utils.encode_cell({ r: row, c: 2 }); // Risk Score ustuni (C)
        if (worksheet[riskCell]) {
          const riskValue = worksheet[riskCell].v;
          let textColor = '000000'; // Standart qora rang
          if (riskValue.includes(t('Critical')))
            textColor = 'FF0000'; // Qizil
          else if (riskValue.includes(t('High')))
            textColor = 'FFA500'; // Sariq
          else if (riskValue.includes(t('Medium')))
            textColor = 'FFD700'; // Oltin sariq
          else if (riskValue.includes(t('Low'))) textColor = '008000'; // Yashil

          worksheet[riskCell].s = {
            font: { color: { rgb: textColor } }, // Matn rangi
            alignment: { horizontal: 'left' }
          };
        }
      }

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Top Risk Hosts');
      XLSX.writeFile(workbook, 'Top_Risk_Hosts_Report.xlsx');
      toast.setMessage(t('Excel file exported successfully')).setDesc('').success();
    } catch (error) {
      console.error('Excel eksportida xato:', error);
      toast.setMessage(t('Failed to export Excel file')).setDesc('').error();
    } finally {
      setIsEnabled(false);
    }
  };

  const handleExport = (type: 'pdf' | 'excel') => {
    setExportType(type);
    if (isEnabled) {
      refetch();
    } else {
      setIsEnabled(true);
    }
  };

  const menu = (
    <Menu
      onClick={({ key }) => handleExport(key as 'pdf' | 'excel')}
      items={[
        { key: 'pdf', label: t('Export as PDF') },
        { key: 'excel', label: t('Export as Excel') }
      ]}
    />
  );

  return (
    <div>
      <Dropdown overlay={menu} trigger={['click']}>
        <CustomButton
          disabled={isLoading || isRefetching}
          icon={<SaveOutlined />}
          type="primary"
          size="large">
          {isLoading || isRefetching ? (
            <Flex gap={'middle'} align="center">
              <Spin size="small" />
              <div>{t('Export')}</div>
            </Flex>
          ) : (
            t('Export')
          )}
        </CustomButton>
      </Dropdown>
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
        ref={buttonRef}
        onAfterPrint={() => setIsEnabled(false)}
      />
      <div style={{ display: 'none' }}>
        <div ref={componentRef} style={{ background: 'white', height: '100vh' }}>
          <Flex gap={'25px'} vertical align="center">
            <Title level={4}>
              {t('Top Risk Hosts')} ({data?.length || 0})
            </Title>
            <Table
              rowKey={'id'}
              columns={DATA_COLUMNS}
              dataSource={get(data, 'data', [])}
              loading={isLoading || isRefetching}
              pagination={false}
            />
          </Flex>
        </div>
      </div>
    </div>
  );
};

export default TopRiskHostsReport;
