import './App.css'
import HHeader from './components/common/HHeader';

import { Layout } from 'antd';
import Apphome from './components/views/Apphome';
import FFooter from './components/common/FFooter';
const { Header, Content, Footer } = Layout;

function App() {

  return (

    <Layout className='mainLayout'>
      <Header >
        <HHeader />
      </Header>
      <Content>
        <Apphome />
      </Content>
      <Footer>
        <FFooter/>
      </Footer>
    </Layout>

  )
}

export default App
