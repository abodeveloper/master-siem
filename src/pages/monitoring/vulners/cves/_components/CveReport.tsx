import { SaveOutlined } from '@ant-design/icons';
import { Dropdown, Flex, Menu, Spin, Table, Typography, message } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import { get } from 'lodash';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import ReactToPrint from 'react-to-print';
import * as XLSX from 'xlsx';

const { Title } = Typography;

interface PropsInterface {
  DATA_COLUMNS: any;
  defaultFilters: any;
}

const CveReport: React.FC<PropsInterface> = ({ DATA_COLUMNS, defaultFilters }) => {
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
    queryKey: ['nmap', { ...defaultFilters }],
    queryFn: () => ApiService.AnyRequest('nmap_v2.host_cves_all', { ...defaultFilters }),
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
        exportCveToExcel(data);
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

  const exportCveToExcel = (data: any[]) => {
    console.log('Exporting to Excel - Data:', data); // Debug: Log data

    // Step 1: Transform data
    const worksheetData = data.map((item) => {
      const row: { [key: string]: any } = {};
      row[t('Name')] = get(item, 'cve.name', '');
      const cvss = Number(get(item, 'cve.severity', 0));
      row[t('Severity')] =
        cvss === 0
          ? `${t('None')} - ${cvss}`
          : cvss <= 3.9
            ? `${t('Low')} - ${cvss}`
            : cvss <= 6.9
              ? `${t('Medium')} - ${cvss}`
              : cvss <= 8.9
                ? `${t('High')} - ${cvss}`
                : `${t('Critical')} - ${cvss}`;
      row[t('Type')] = get(item, 'cve.type', 'Unknown');
      row[t('Is exploit')] = get(item, 'cve.is_exploit', false) ? 'Yes' : 'No';
      row[t('IP')] = get(item, 'interface.ip', '');
      row[t('Host name')] = get(item, 'interface.host.name', '');
      row[t('Port')] = get(item, 'port', '');
      row[t('Solved')] = get(item, 'solved', false) ? t('Resolved') : t('Unresolved');
      row[t('Created at')] = get(item, 'created_at', '').slice(0, 19).replace('T', ' ') || '';
      row[t('Updated at')] = get(item, 'updated_at', '').slice(0, 19).replace('T', ' ') || '';

      return row;
    });

    if (!worksheetData.length) {
      message.error(t('No data to export to Excel'));
      setIsEnabled(false);
      return;
    }

    try {
      // Step 2: Create worksheet
      const worksheet = XLSX.utils.json_to_sheet(worksheetData);

      // Step 3: Customize column widths
      worksheet['!cols'] = [
        { wch: 20 }, // Name
        { wch: 15 }, // Severity
        { wch: 15 }, // Type
        { wch: 10 }, // Is exploit
        { wch: 15 }, // IP
        { wch: 20 }, // Host name
        { wch: 10 }, // Port
        { wch: 10 }, // Solved
        { wch: 20 }, // Created at
        { wch: 20 } // Updated at
      ];

      // Step 4: Style headers
      const range = XLSX.utils.decode_range(worksheet['!ref'] || 'A1');
      for (let col = range.s.c; col <= range.e.c; col++) {
        const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
        if (worksheet[cellAddress]) {
          worksheet[cellAddress].s = {
            font: { bold: true, color: { rgb: 'FFFFFF' } }, // White text
            fill: { fgColor: { rgb: '4F81BD' } }, // Blue background
            alignment: { horizontal: 'center' }
          };
        }
      }

      // Step 5: Style specific columns or cells
      for (let row = 1; row <= range.e.r; row++) {
        // Example: Set text color for the 'Severity' column (column B, index 1)
        const severityCell = XLSX.utils.encode_cell({ r: row, c: 1 });
        if (worksheet[severityCell]) {
          const severityValue = worksheet[severityCell].v;
          let textColor = '000000'; // Default black
          if (severityValue.includes(t('Critical'))) {
            textColor = 'FF0000'; // Red for Critical
          } else if (severityValue.includes(t('High'))) {
            textColor = 'FFA500'; // Orange for High
          } else if (severityValue.includes(t('Medium'))) {
            textColor = 'FFFF00'; // Yellow for Medium
          } else if (severityValue.includes(t('Low'))) {
            textColor = '008000'; // Green for Low
          }
          worksheet[severityCell].s = {
            font: { color: { rgb: textColor } },
            alignment: { horizontal: 'left' }
          };
        }

        // Example: Set background color for the 'Solved' column (column H, index 7)
        const solvedCell = XLSX.utils.encode_cell({ r: row, c: 7 });
        if (worksheet[solvedCell]) {
          const solvedValue = worksheet[solvedCell].v;
          worksheet[solvedCell].s = {
            fill: {
              fgColor: { rgb: solvedValue === t('Resolved') ? 'D4EDDA' : 'F8D7DA' } // Green for Resolved, Red for Unresolved
            },
            alignment: { horizontal: 'center' }
          };
        }
      }

      // Step 6: Create and download file
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'CVE Report');
      XLSX.writeFile(workbook, 'CVE_Report.xlsx');
      message.success(t('Excel file exported successfully'));
    } catch (error) {
      console.error('Excel Export Error:', error);
      message.error(t('Failed to export Excel file'));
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
              {t('Common Vulnerabilities and Exposures (CVES)')} ({data?.length || 0})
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
