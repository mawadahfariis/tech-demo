import { Row, Col } from 'antd'
import { Card } from 'antd';
const { Meta } = Card;
import image1 from "../../assets/images/advanced-option.jpg"
import image2 from "../../assets/images/unlimited-features.jpg"
import image3 from "../../assets/images/easy-customise.jpg"
import image4 from "../../assets/images/clean-design.jpg"
import image5 from "../../assets/images/great-support.jpg"
import image6 from "../../assets/images/modern-design.jpg"
const FFeature = () => {
    return (
        <div id='features' className="block aboutBlock">
            <div className="container-fluid">
                <div className='titleHolder'>
                    <h2>key features and benifit</h2>
                </div>
                <Row gutter={[16, 16]}>
                    <Col xs={{ span: 24 }} sm={{ span: 12 }} md={{ span: 8 }} >
                        <Card
                            hoverable
                            cover={<img alt="modern design" src={image1} />}
                        >
                            <Meta title="Advanced option" />
                        </Card>
                    </Col>
                    <Col xs={{ span: 24 }} sm={{ span: 12 }} md={{ span: 8 }} >
                        <Card
                            hoverable
                            cover={<img alt="modern design" src={image2} />}
                        >
                            <Meta title="Unlimited features" />
                        </Card>
                    </Col>
                    <Col xs={{ span: 24 }} sm={{ span: 12 }} md={{ span: 8 }} >
                        <Card
                            hoverable
                            cover={<img alt="modern design" src={image3} />}
                        >
                            <Meta title="Easy customise" />
                        </Card>
                    </Col>
                    <Col xs={{ span: 24 }} sm={{ span: 12 }} md={{ span: 8 }}>
                        <Card
                            hoverable
                            cover={<img alt="modern design" src={image4} />}
                        >
                            <Meta title="Clean design" />
                        </Card>
                    </Col>
                    <Col xs={{ span: 24 }} sm={{ span: 12 }} md={{ span: 8 }} >
                        <Card
                            hoverable
                            cover={<img alt="modern design" src={image5} />}
                        >
                            <Meta title="Great support" />
                        </Card>
                    </Col>
                    <Col xs={{ span: 24 }} sm={{ span: 12 }} md={{ span: 8 }} >
                        <Card
                            hoverable
                            cover={<img alt="modern design" src={image6} />}
                        >
                            <Meta title="Modern design" />
                        </Card>
                    </Col>

                </Row>
            </div>
        </div>
    );
}

export default FFeature;