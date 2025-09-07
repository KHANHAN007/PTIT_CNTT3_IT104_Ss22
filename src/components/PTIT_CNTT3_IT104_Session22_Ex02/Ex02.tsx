import { UserOutlined } from '@ant-design/icons';
import { Input } from 'antd';
function Ex02() {
    return (
        <div>
            <Input size="large" placeholder="large size" prefix={<UserOutlined />} />
            <br />
            <br />
            <Input placeholder="default size" prefix={<UserOutlined />} />
            <br />
            <br />
            <Input size="small" placeholder="small size" prefix={<UserOutlined />} />
        </div>
    )
}

export default Ex02
