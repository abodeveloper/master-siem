import type { TimeRangePickerProps } from 'antd';
import { DatePicker } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import { isEmpty } from 'lodash';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
const { RangePicker } = DatePicker;

export interface CustomDateRangePickerProps
  extends Omit<TimeRangePickerProps, 'onChange' | 'value'> {
  showTime?: boolean;
  value: [number | null, number | null];
  timeInterval?: string;
}

const StyledElement = styled(RangePicker)`
  /* Stil qo'shishingiz mumkin, hozircha bo'sh qoldirilgan */
`;

const rangePresets: { label: string; value: [Dayjs, Dayjs] }[] = [
  { label: 'Last 1 Day', value: [dayjs().subtract(1, 'day'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 2 Days', value: [dayjs().subtract(2, 'day'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 7 Days', value: [dayjs().subtract(7, 'day'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 30 Days', value: [dayjs().subtract(30, 'day'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 3 Months', value: [dayjs().subtract(3, 'month'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 6 Months', value: [dayjs().subtract(6, 'month'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 1 Year', value: [dayjs().subtract(1, 'year'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 2 Years', value: [dayjs().subtract(2, 'year'), dayjs()] as [Dayjs, Dayjs] },
  {
    label: 'Yesterday',
    value: [dayjs().subtract(1, 'day').startOf('day'), dayjs().subtract(1, 'day').endOf('day')] as [
      Dayjs,
      Dayjs
    ]
  },
  {
    label: 'Day Before Yesterday',
    value: [dayjs().subtract(2, 'day').startOf('day'), dayjs().subtract(2, 'day').endOf('day')] as [
      Dayjs,
      Dayjs
    ]
  },
  {
    label: 'This Day Last Week',
    value: [
      dayjs().subtract(1, 'week').startOf('day'),
      dayjs().subtract(1, 'week').endOf('day')
    ] as [Dayjs, Dayjs]
  },
  {
    label: 'Previous Week',
    value: [
      dayjs().subtract(1, 'week').startOf('week'),
      dayjs().subtract(1, 'week').endOf('week')
    ] as [Dayjs, Dayjs]
  },
  {
    label: 'Previous Month',
    value: [
      dayjs().subtract(1, 'month').startOf('month'),
      dayjs().subtract(1, 'month').endOf('month')
    ] as [Dayjs, Dayjs]
  },
  {
    label: 'Previous Year',
    value: [
      dayjs().subtract(1, 'year').startOf('year'),
      dayjs().subtract(1, 'year').endOf('year')
    ] as [Dayjs, Dayjs]
  },
  { label: 'Today', value: [dayjs().startOf('day'), dayjs().endOf('day')] as [Dayjs, Dayjs] },
  { label: 'Today So Far', value: [dayjs().startOf('day'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'This Week', value: [dayjs().startOf('week'), dayjs().endOf('week')] as [Dayjs, Dayjs] },
  { label: 'This Week So Far', value: [dayjs().startOf('week'), dayjs()] as [Dayjs, Dayjs] },
  {
    label: 'This Month',
    value: [dayjs().startOf('month'), dayjs().endOf('month')] as [Dayjs, Dayjs]
  },
  { label: 'This Month So Far', value: [dayjs().startOf('month'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'This Year', value: [dayjs().startOf('year'), dayjs().endOf('year')] as [Dayjs, Dayjs] },
  { label: 'This Year So Far', value: [dayjs().startOf('year'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 5 Minutes', value: [dayjs().subtract(5, 'minute'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 15 Minutes', value: [dayjs().subtract(15, 'minute'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 30 Minutes', value: [dayjs().subtract(30, 'minute'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 1 Hour', value: [dayjs().subtract(1, 'hour'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 3 Hours', value: [dayjs().subtract(3, 'hour'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 6 Hours', value: [dayjs().subtract(6, 'hour'), dayjs()] as [Dayjs, Dayjs] },
  { label: 'Last 12 Hours', value: [dayjs().subtract(12, 'hour'), dayjs()] as [Dayjs, Dayjs] }
];

const CustomDateRangePicker: React.FC<CustomDateRangePickerProps> = ({
  showTime = true,
  format = showTime ? 'YYYY/MM/DD HH:mm' : 'YYYY/MM/DD',
  timeInterval = 'CUSTOM',
  value = [],
  ...rest
}) => {
  const activePresetRef = useRef(timeInterval);
  const [dates, setDates] = useState<[Dayjs | null, Dayjs | null] | null>();

  const [searchParams, setSearchParams] = useSearchParams();

  const handleDateChange = (
    dates: [number | null, number | null] | null,
    selectedPreset?: string
  ) => {
    if (selectedPreset) {
      searchParams.set('time_interval', selectedPreset);
    } else {
      searchParams.delete('time_interval');
    }

    if (dates && !isEmpty(dates)) {
      if (dates[0]) {
        const time_from = dates[0].toString();
        searchParams.set('time_from', time_from);
      }
      if (dates[1]) {
        const time_till = dates[1].toString();
        searchParams.set('time_till', time_till);
      }
    } else {
      searchParams.delete('time_from');
      searchParams.delete('time_till');
    }
    setSearchParams(searchParams, { replace: true });
  };

  useEffect(() => {
    if (timeInterval) {
      const preset = rangePresets.find((preset) => preset.label === timeInterval);
      if (preset) {
        const unixDates: [number | null, number | null] = [
          preset.value[0] ? preset.value[0].unix() : null,
          preset.value[1] ? preset.value[1].unix() : null
        ];
        activePresetRef.current = timeInterval;
        setDates(preset.value);
        handleDateChange(unixDates, timeInterval);
      } else {
        const dates: [Dayjs | null, Dayjs | null] = [
          value[0] ? dayjs.unix(value[0]) : null,
          value[1] ? dayjs.unix(value[1]) : null
        ];
        activePresetRef.current = 'CUSTOM';
        setDates(dates);
        handleDateChange(value, activePresetRef.current);
      }
    } 
  }, [timeInterval]);

  const handlePresetClick = (label: string, value: [Dayjs, Dayjs]) => {
    activePresetRef.current = label;
    setDates(value);
    const unixDates: [number | null, number | null] = [
      value[0]?.unix() || null,
      value[1]?.unix() || null
    ];
    handleDateChange(unixDates, activePresetRef.current);
  };

  const handleRangeChange = (selectedDates: [Dayjs | null, Dayjs | null] | null) => {
    if (selectedDates) {
      activePresetRef.current = 'CUSTOM';
      const unixDates: [number | null, number | null] = [
        selectedDates[0]?.unix() || null,
        selectedDates[1]?.unix() || null
      ];
      setDates(selectedDates);
      handleDateChange(unixDates, activePresetRef.current);
    }
  };

  const memoizedPresets = useMemo(
    () =>
      rangePresets.map((preset, index) => ({
        ...preset,
        label: (
          <div
            key={index}
            className={`ant-picker-presets-item  ${
              activePresetRef.current === preset.label ? 'active' : ''
            }`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handlePresetClick(preset.label, preset.value);
            }}>
            {preset.label}
          </div>
        )
      })),
    [activePresetRef.current]
  );

  return (
    <StyledElement
      showTime={showTime}
      format={format}
      value={dates}
      presets={memoizedPresets}
      onChange={handleRangeChange}
      {...rest}
    />
  );
};

export default CustomDateRangePicker;
