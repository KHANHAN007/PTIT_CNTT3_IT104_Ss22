
import React, { useMemo, useState } from "react";
import {
    App,
    Button,
    Card,
    ConfigProvider,
    DatePicker,
    Form,
    Input,
    Modal,
    Popconfirm,
    Select,
    Space,
    Table,
    Tag,
    Typography,
    Layout,
    Menu,
    Radio,
} from "antd";
import { Delete, Edit, Image, ToggleOn } from "@mui/icons-material";
import type { ColumnsType } from "antd/es/table";
import viVN from "antd/es/locale/vi_VN";
import dayjs, { Dayjs } from "dayjs";
import "antd/dist/reset.css";
import "dayjs/locale/vi";
import "./Ex10.css";

dayjs.locale("vi");

const { Sider, Content } = Layout;

type User = {
    id: string;
    name: string;
    date: string;
    active: boolean;
};

const seed: User[] = [
    { id: "1", name: "Jssa Jas", date: "2021-04-09", active: true },
    { id: "2", name: "Pauline Jas", date: "2021-01-26", active: true },
    { id: "3", name: "Sherilyn Metzel", date: "2021-01-27", active: false },
    { id: "4", name: "Haily Carthew", date: "2018-01-27", active: true },
    { id: "5", name: "Dorothea Joicey", date: "2017-12-12", active: false },
    { id: "6", name: "Mikaela Pinel", date: "2017-12-10", active: true },
    { id: "7", name: "Donnell Farries", date: "2017-12-03", active: false },
    { id: "8", name: "Letizia Puncher", date: "2017-12-09", active: true },
];

export default function UsersPage() {
    const [data, setData] = useState<User[]>(seed);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null]>([null, null]);
    const [searchName, setSearchName] = useState("");
    const [status, setStatus] = useState<string>("Any");
    const filtered = useMemo(() => {
        return data.filter((u) => {
            const nameHit = !searchName || u.name.toLowerCase().includes(searchName.toLowerCase());
            const [from, to] = dateRange;
            const date = dayjs(u.date);
            const dateHit =
                (!from || date.isSame(from, "day") || date.isAfter(from, "day")) &&
                (!to || date.isSame(to, "day") || date.isBefore(to, "day"));
            const statusHit =
                status === "Any" || (status === "Active" && u.active) || (status === "Disabled" && !u.active);
            return nameHit && dateHit && statusHit;
        });
    }, [data, searchName, dateRange, status]);

    const columns: ColumnsType<User> = [
        {
            title: <span>Photo</span>,
            dataIndex: "photo",
            key: "photo",
            align: "center",
            render: () => <Image style={{ color: "#888" }} />,
        },
        {
            title: <span>Name</span>,
            dataIndex: "name",
            key: "name",
            render: (text) => <Typography.Text>{text}</Typography.Text>,
        },
        {
            title: <span>Date</span>,
            dataIndex: "date",
            key: "date",
            render: (d: string) => dayjs(d).format("DD MMM YYYY"),
        },
        {
            title: <span></span>,
            dataIndex: "active",
            key: "active",
            align: "center",
            render: (active: boolean) => <ToggleOn style={{ color: active ? "#1890ff" : "#aaa" }} />,
        },
        {
            title: <span>Actions</span>,
            key: "actions",
            align: "center",
            render: (_v, record) => (
                <Space>
                    <Button icon={<Edit />} size="small">Edit</Button>
                    <Button icon={<Delete />} size="small" danger>Delete</Button>
                </Space>
            ),
        },
    ];

    return (
        <ConfigProvider locale={viVN}>
            <Layout style={{ minHeight: "100vh", background: "#fafbfc" }}>
                <Sider width={220} style={{ background: "#fff", borderRight: "1px solid #eee" }}>
                    <Menu
                        mode="inline"
                        defaultSelectedKeys={["crud"]}
                        style={{ height: "100%", borderRight: 0, marginTop: 24 }}
                        items={[
                            { key: "overview", icon: <span className="material-icons">bar_chart</span>, label: "Overview" },
                            { key: "crud", icon: <span className="material-icons">grid_on</span>, label: "CRUD" },
                            { key: "settings", icon: <span className="material-icons">settings</span>, label: "Settings" },
                        ]}
                    />
                </Sider>
                <Content style={{ padding: 32 }}>
                    <div style={{ display: "flex", gap: 24 }}>
                        <Card style={{ flex: 1 }} bodyStyle={{ padding: 0 }}>
                            <Table
                                rowKey="id"
                                columns={columns}
                                dataSource={filtered}
                                pagination={{ pageSize: 8 }}
                                rowSelection={{
                                    selectedRowKeys,
                                    onChange: setSelectedRowKeys,
                                }}
                                bordered
                            />
                        </Card>
                        <Card style={{ width: 320 }}>
                            <Button type="primary" block style={{ marginBottom: 16, background: '#219150' }}>
                                New User
                            </Button>
                            <Space direction="vertical" style={{ width: "100%" }}>
                                <div>
                                    <Typography.Text type="secondary">All/ <span style={{ color: '#1890ff' }}>32</span></Typography.Text>
                                    <Typography.Text style={{ marginLeft: 8, color: '#1890ff' }}>Active/ 16</Typography.Text>
                                    <Typography.Text style={{ marginLeft: 8, color: '#1890ff' }}>Selected/ {selectedRowKeys.length}</Typography.Text>
                                </div>
                                <DatePicker.RangePicker
                                    style={{ width: "100%" }}
                                    value={dateRange as any}
                                    onChange={(val) => setDateRange(val ?? [null, null])}
                                    format="DD MMM YY"
                                    placeholder={["01 May 21", "27 May 21"]}
                                />
                                <Input
                                    placeholder="Name"
                                    value={searchName}
                                    onChange={e => setSearchName(e.target.value)}
                                />
                                <Radio.Group
                                    value={status}
                                    onChange={e => setStatus(e.target.value)}
                                    style={{ marginTop: 8 }}
                                >
                                    <Radio value="Disabled">Disabled</Radio>
                                    <Radio value="Active">Active</Radio>
                                    <Radio value="Any">Any</Radio>
                                </Radio.Group>
                            </Space>
                        </Card>
                    </div>
                </Content>
            </Layout>
        </ConfigProvider>
    );
}