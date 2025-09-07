import { DownOutlined, UserOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Button, Dropdown, message, Space } from 'antd';

const handleMenuClick: MenuProps['onClick'] = (e) => {
  message.info(`Click on menu item ${e.key}`);
  console.log('click menu item', e);
};

const items: MenuProps['items'] = [
  {
    label: 'Cài đặt',
    key: '1',
    icon: <UserOutlined />,
  },
  {
    label: 'Đổi mật khẩu',
    key: '2',
    icon: <UserOutlined />,
  },
  {
    label: 'Đăng xuất',
    key: '3',
    icon: <UserOutlined />,
    danger: true,
  },
];

const menuProps = {
  items,
  onClick: handleMenuClick,
};

function Ex05() {
  return (
    <div>
      <Dropdown menu={menuProps}>
      <Button>
        <Space>
          Nguyễn Văn A
          <DownOutlined />
        </Space>
      </Button>
    </Dropdown>
    </div>
  )
}

export default Ex05
