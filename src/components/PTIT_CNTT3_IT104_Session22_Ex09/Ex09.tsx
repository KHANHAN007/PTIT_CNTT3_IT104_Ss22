import { useMemo, useState } from "react";
import {
    Table,
    Button,
    Space,
    Popconfirm,
    App,
    Tag,
    Typography,
    ConfigProvider,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import viVN from "antd/es/locale/vi_VN";
import dayjs from "dayjs";
import "dayjs/locale/vi";
import "antd/dist/reset.css";
import "./Ex09.css";

dayjs.locale("vi");

type Gender = "Nam" | "Nữ";

type User = {
    key: string;
    fullName: string;
    gender: Gender;
    dob: string;
    email: string;
    address: string;
};

const initialData: User[] = [
    {
        key: "1",
        fullName: "Nguyễn Văn A",
        gender: "Nam",
        dob: "1990-01-01",
        email: "nguyenvana@example.com",
        address: "Hà Nội",
    },
    {
        key: "2",
        fullName: "Trần Thị B",
        gender: "Nữ",
        dob: "1995-02-02",
        email: "tranthib@example.com",
        address: "TP. Hồ Chí Minh",
    },
    {
        key: "3",
        fullName: "Phạm Văn C",
        gender: "Nam",
        dob: "1992-03-03",
        email: "phamvanc@example.com",
        address: "Đà Nẵng",
    },
    {
        key: "4",
        fullName: "Lê Thị D",
        gender: "Nữ",
        dob: "1993-04-04",
        email: "lethid@example.com",
        address: "Hải Phòng",
    },
    {
        key: "5",
        fullName: "Nguyễn Văn E",
        gender: "Nam",
        dob: "1991-05-05",
        email: "nguyenvane@example.com",
        address: "Cần Thơ",
    },
];

export default function UserTable() {
    const { message } = App.useApp();
    const [data, setData] = useState<User[]>(initialData);

    const onEdit = (record: User) => {
        message.info(`Sửa: ${record.fullName}`);
    };

    const onDelete = (key: string) => {
        setData((prev) => prev.filter((x) => x.key !== key));
        message.success("Đã xóa người dùng");
    };

    const columns: ColumnsType<User> = useMemo(
        () => [
            {
                title: "STT",
                key: "index",
                width: 80,
                align: "center",
                render: (_value, _record, index) => index + 1,
            },
            {
                title: "Họ và tên",
                dataIndex: "fullName",
                key: "fullName",
                render: (text) => <Typography.Text strong>{text}</Typography.Text>,
            },
            {
                title: "Giới tính",
                dataIndex: "gender",
                key: "gender",
                width: 110,
                render: (gender: Gender) =>
                    gender === "Nam" ? (
                        <Tag color="blue">Nam</Tag>
                    ) : (
                        <Tag color="magenta">Nữ</Tag>
                    ),
            },
            {
                title: "Ngày sinh",
                dataIndex: "dob",
                key: "dob",
                width: 150,
                render: (d: string) => dayjs(d).format("DD/MM/YYYY"),
            },
            {
                title: "Email",
                dataIndex: "email",
                key: "email",
                ellipsis: true,
            },
            {
                title: "Địa chỉ",
                dataIndex: "address",
                key: "address",
                ellipsis: true,
            },
            {
                title: "Chức năng",
                key: "actions",
                width: 200,
                align: "center",
                render: (_value, record) => (
                    <Space>
                        <Button
                            onClick={() => onEdit(record)}
                            style={{ backgroundColor: "#fadb14", borderColor: "#fadb14", color: "#222" }}
                        >
                            Sửa
                        </Button>
                        <Popconfirm
                            title="Xóa người dùng"
                            description={`Bạn có chắc muốn xóa ${record.fullName}?`}
                            okText="Xóa"
                            cancelText="Hủy"
                            onConfirm={() => onDelete(record.key)}
                            okButtonProps={{ danger: true }}
                        >
                            <Button danger>Xóa</Button>
                        </Popconfirm>
                    </Space>
                ),
            },
        ],
        []
    );

    return (
        <ConfigProvider locale={viVN}>
            <App>
                <Table<User>
                    rowKey="key"
                    columns={columns}
                    dataSource={data}
                    bordered
                    size="middle"
                    pagination={{ pageSize: 5, showSizeChanger: false }}
                    rowClassName={(_record, index) => (index % 2 === 1 ? 'table-row-even' : '')}
                />
            </App>
        </ConfigProvider>
    );
}