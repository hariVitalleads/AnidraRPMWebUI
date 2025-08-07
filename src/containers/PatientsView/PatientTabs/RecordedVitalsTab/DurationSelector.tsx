import React, { useMemo, useState } from 'react';
import { Dropdown, Menu, Button, DatePicker } from 'antd';
import { DownOutlined } from '@ant-design/icons';

const { RangePicker } = DatePicker;

type DurationSelectorProps = {
  patientKey: string;
  selectedKey: string;
  onTimeChange: (key: string, start: number, end: number, isCustom: boolean) => void;
  disabled?: boolean;
};

const defaultDurations: Record<string, number> = {
  last_connection: 0,
  last_1h: 1 * 60 * 60 * 1000,
  last_6h: 6 * 60 * 60 * 1000,
  last_12h: 12 * 60 * 60 * 1000,
  last_24h: 24 * 60 * 60 * 1000
};
const formatDurationKey = (key: string) => key.replace('_', ' ').replace('last', 'Last');

const DurationSelector: React.FC<DurationSelectorProps> = ({ selectedKey, onTimeChange, disabled = false  }) => {
  const [customDateVisible, setCustomDateVisible] = useState<boolean>(false);
  const [customDates, setCustomDates] = useState<any>(null);
  const selectedDuration = useMemo(() => formatDurationKey(selectedKey), [selectedKey]);

  const handleMenuClick = ({ key }: { key: string }) => {
    if (key === 'custom_date') {
      setCustomDateVisible(true);
      return;
    }

    const duration = defaultDurations[key] || 0;
    setCustomDates(null);
    setCustomDateVisible(false);
    onTimeChange(key, Date.now() - duration, Date.now(), key === 'last_connection');
  };

  const handleDateChange = (dates: any) => {
    if (!dates) return;
    setCustomDates(dates);
    onTimeChange('custom_date', dates[0].valueOf(), dates[1].valueOf(), true);
  };

  const menu = (
    <Menu onClick={handleMenuClick} selectedKeys={[selectedKey]}>
      {Object.keys(defaultDurations).map((key) => (
        <Menu.Item key={key}>{key.replace('_', ' ').replace('last', 'Last')}</Menu.Item>
      ))}
      <Menu.SubMenu key="custom_date" title="Custom Date">
        <div style={{ padding: '10px' }}>
          <RangePicker showTime format="YYYY-MM-DD HH:mm:ss" value={customDates} onChange={handleDateChange} />
        </div>
      </Menu.SubMenu>
    </Menu>
  );

  return (
    <Dropdown overlay={menu} trigger={['click']} disabled={disabled}>
      <Button disabled={disabled}>{selectedDuration} <DownOutlined /></Button>
    </Dropdown>
  );
};

export default DurationSelector;
