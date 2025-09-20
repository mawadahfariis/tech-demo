import { useState } from 'react';
import { Menu } from 'antd';
import { Anchor, Drawer, Button } from 'antd';

const HHeader = () => {
    const [setVisible] = useState(false);
    const [open] = useState(false);


    const showDrawer = () => {
        setVisible(true);
    };

    const onClose = () => {
        setVisible(false);
    };
    return (
        <div className="container-fluid">
            <div className="header">
                <div className="logo" >
                    <i className="fas fa-bolt"></i>
                    <a>Tech</a>
                </div>
                <div className="mobileHidden">
                    <Anchor
                        targetOffset={65}
                        items={[
                            { key: 'home', href: '#home', title: 'Home' },
                            { key: 'about', href: '#about', title: 'About' },
                            { key: 'features', href: '#features', title: 'Features' },
                            { key: 'works', href: '#works', title: 'How it works' },
                            { key: 'faq', href: '#faq', title: 'FAQ' },
                            { key: 'pricing', href: '#pricing', title: 'Pricing' },
                            { key: 'contact', href: '#contact', title: 'Contact' },
                        ]}
                    />
                </div>

                <div className="mobileVisible">
                    <Button type="primary" onClick={showDrawer}>
                        <i className="fas fa-bars"></i>
                    </Button>
                    <Drawer
                        placement="right"
                        closable={false}
                        onClose={onClose}
                        open={open}
                    >
                        <Anchor
                            targetOffset={65}
                            items={[
                                { key: 'home', href: '#home', title: 'Home' },
                                { key: 'about', href: '#about', title: 'About' },
                                { key: 'features', href: '#features', title: 'Features' },
                                { key: 'works', href: '#works', title: 'How it works' },
                                { key: 'faq', href: '#faq', title: 'FAQ' },
                                { key: 'pricing', href: '#pricing', title: 'Pricing' },
                                { key: 'contact', href: '#contact', title: 'Contact' },
                            ]}
                        />
                    </Drawer>
                </div>
            </div>
        </div >

    );
}

export default HHeader;