import Toast from 'react-bootstrap/Toast';

function Ex07() {
  return (
    <div>
       <Toast>
      <Toast.Header>
        <img src="holder.js/20x20?text=%20" className="rounded me-2" alt="" />
        <strong className="me-auto">Cảnh báo</strong>
        <small>11 mins ago</small>
      </Toast.Header>
      <Toast.Body>Cảnh báo: Đây là một thông báo.</Toast.Body>
    </Toast>
    </div>
  )
}

export default Ex07
