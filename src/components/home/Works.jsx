import React, { useState } from 'react';
import { Button, Modal } from 'antd';
const Works = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const showModal = () => {
        setIsModalOpen(true);
    };
    const handleOk = () => {
        setIsModalOpen(false);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };

    return (
        <div id="works" className="block worksBlock">
            <div className="container-fluid">
                <div className="titleHolder">
                    <h2> How it works</h2>
                    <p>watch this video</p>
                </div>
                <div className='contentHolder'>
                <Button onClick={showModal}>
                    <i className='fas fa-play'></i>
                </Button>
                </div>
                <Modal
                    title="tutorial"
                    closable={{ 'aria-label': 'Custom Close Button' }}
                    open={isModalOpen}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    footer={null}
                >
                     <iframe title="Woocommerce Tutorial" width="100%" height="350" src="https://www.youtube.com"></iframe>
                </Modal>


            </div>
        </div>

    );
}

export default Works;