
import React from 'react';
import { Form, Input, Button, Select, Row, Col, Typography } from 'antd';

const { Title } = Typography;
const { Option } = Select;

const cities = [
    { value: 'Hà Nội', districts: ['Thanh Xuân', 'Cầu Giấy', 'Đống Đa'] },
    { value: 'Hồ Chí Minh', districts: ['Quận 1', 'Quận 3', 'Quận 7'] },
];

const Ex08 = () => {
    const [form] = Form.useForm();
    const [districts, setDistricts] = React.useState(cities[0].districts);

    const handleCityChange = (value: string) => {
        const city = cities.find(c => c.value === value);
        setDistricts(city ? city.districts : []);
        form.setFieldsValue({ district: undefined });
    };

    const onFinish = (values: any) => {
        console.log('Form values:', values);
    };

    return (
        <div style={{ maxWidth: 600, margin: '0 auto', padding: 24 }}>
            <Title level={2} style={{ textAlign: 'center', marginBottom: 24 }}>
                Đăng ký tài khoản
            </Title>
            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
            >
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Vui lòng nhập email!' }]}>
                            <Input placeholder="Nhập email" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item label="Mật khẩu" name="password" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}>
                            <Input.Password placeholder="Nhập mật khẩu" />
                        </Form.Item>
                    </Col>
                </Row>
                <Form.Item label="Họ và tên" name="fullname" rules={[{ required: true, message: 'Vui lòng nhập họ và tên!' }]}>
                    <Input placeholder="Ví dụ: Nguyễn Văn A" />
                </Form.Item>
                <Form.Item label="Địa chỉ" name="address" rules={[{ required: true, message: 'Vui lòng nhập địa chỉ!' }]}>
                    <Input placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
                </Form.Item>
                <Row gutter={16}>
                    <Col span={8}>
                        <Form.Item label="Thành phố" name="city" initialValue={cities[0].value} rules={[{ required: true, message: 'Vui lòng chọn thành phố!' }]}>
                            <Select onChange={handleCityChange}>
                                {cities.map(city => (
                                    <Option key={city.value} value={city.value}>{city.value}</Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col span={8}>
                        <Form.Item label="Quận" name="district" rules={[{ required: true, message: 'Vui lòng chọn quận!' }]}>
                            <Select placeholder="Chọn quận">
                                {districts.map(d => (
                                    <Option key={d} value={d}>{d}</Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col span={8}>
                        <Form.Item label="Mã bưu điện" name="zipcode" rules={[{ required: true, message: 'Vui lòng nhập mã bưu điện!' }]}>
                            <Input placeholder="" />
                        </Form.Item>
                    </Col>
                </Row>
                <Form.Item>
                    <Button type="primary" htmlType="submit" block style={{ height: 40, fontSize: 18 }}>
                        Submit
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default Ex08;
