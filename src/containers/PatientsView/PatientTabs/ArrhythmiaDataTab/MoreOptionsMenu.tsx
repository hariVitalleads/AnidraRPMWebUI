import React, { useMemo } from 'react';
import { Dropdown, Menu, Button } from 'antd';
import {  
  PrinterOutlined,
  ReloadOutlined,  
  MenuFoldOutlined
} from '@ant-design/icons';

type MoreOptionsMenuProps = {  
  onPrint: () => void;
  onRefresh: () => void;  
  disablePrint: boolean;
  disableRefresh: boolean;
};

const MoreOptionsMenu: React.FC<MoreOptionsMenuProps> = ({  
  onPrint,
  onRefresh,  
  disablePrint,  
  disableRefresh
}) => {
  const menuItems = useMemo(
    () => [      
      { key: 'print', label: 'Print', icon: <PrinterOutlined />, onClick: onPrint, disabled: disablePrint },
      { key: 'refresh', label: 'Refresh', icon: <ReloadOutlined />, onClick: onRefresh, disabled: disableRefresh },      
    ],
    [onPrint, onRefresh, disablePrint, disableRefresh]
  );

  const renderMenuItems = (items: typeof menuItems) => (
    <Menu>
      {items.map(({ key, label, icon, onClick, disabled }) => (
        <Menu.Item key={key} icon={icon} onClick={onClick} disabled={disabled} title={label}>
          {label}
        </Menu.Item>
      ))}
    </Menu>
  );

  return (
    <Dropdown overlay={renderMenuItems(menuItems)} trigger={['click']}>
      <Button aria-label="More Options"><MenuFoldOutlined /></Button>
    </Dropdown>
  );
};

export default MoreOptionsMenu;
