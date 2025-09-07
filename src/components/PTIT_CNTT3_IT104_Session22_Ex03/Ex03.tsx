import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Ex03() {
    return (
        <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:0/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Phone/Apple/iphone_15/apple-iphone-15-series-8.jpg" />
            <Card.Body>
                <Card.Title>Iphone 15 Pro Max</Card.Title>
                <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                </Card.Text>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}> 
                    <Button variant="primary">Xem chi tiết</Button>
                    <p style={{margin: 0}}>30.000.000 đ</p>
                </div>
            </Card.Body>
        </Card>
    )
}

export default Ex03
