
import { Button, Checkbox, Form, Input, Flex } from 'antd';
const { TextArea } = Input;

const FForm = () => {
    return (
        <div id="form" className="block contactBlock">
            <div className="container-fluid">
                <div className="titleHolder">
                    <h2>Get in Touch</h2>
                </div>
                <Form
                    name="login"
                    initialValues={{ remember: true }}
                    style={{ maxWidth: 360 }}
                >
                    <Form.Item
                        name="full name"
                        rules={[{ required: true, message: 'Please input your full name :) !' }]}
                    >
                        <Input placeholder="full name" />
                    </Form.Item>
                    <Form.Item
                        name="email"
                        rules={[{ required: true, message: 'Please input your email' }]}
                    >
                        <Input type="email" placeholder="email" />
                    </Form.Item>
                    <Form.Item
                        name="phone number"
                        rules={[{ required: true, message: 'Please input your phone number :) !' }]}
                    >
                        <Input placeholder="phone number" />
                    </Form.Item>
                    <Form.Item
                        name="subject"
                        rules={[{ required: true, message: 'Please input your subject!' }]}
                    >
                        <Input placeholder="subject" />
                    </Form.Item>
                    <Form.Item
                        name="message"
                    >
                        <TextArea placeholder="Message" />
                    </Form.Item>




                    <Form.Item>
                        <Form.Item
                            name="remember"
                            valuePropName="checked"
                            noStyle
                            rules={[
                                { validator: (_, value) => value ? Promise.resolve() : Promise.reject('Should accept agreement') },
                            ]}
                        >
                            <Checkbox>I agree with terms and conditions.</Checkbox>
                        </Form.Item>
                    </Form.Item>

                    <Form.Item>
                        <Button block type="primary" htmlType="submit">
                            submit
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
}

export default FForm;