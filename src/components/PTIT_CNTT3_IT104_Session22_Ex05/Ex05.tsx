import { Alert } from 'antd';

function Ex05() {
    return (
        <div>
            <Alert message="Thêm tài khoản thành công" type="success"   showIcon closable/>
            <br />
            <Alert message="Info Text" type="info"  showIcon closable/>
            <br />
            <Alert message="Thêm mới tài khoản thất bại" type="warning"  showIcon closable/>
            <br />
            <Alert message="Tên không được để trống" type="error"  showIcon closable/>
        </div>
    )
}

export default Ex05
