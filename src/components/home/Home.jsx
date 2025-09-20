import { Button,Carousel } from 'antd';

const items = [
  {
    key: '1',
    title: 'Web and mobile payment built for developers',
    content: 'Our innovative web and mobile payment solutions make transactions fast, secure, and effortless for both you and your customers. Say goodbye to the hassle of traditional payment methods and embrace the future of seamless payments.',
  },
  {
    key: '2',
    title: 'Work better together. Schedule meetings',
    content: "Collaborate and achieve your goals as a team. Join forces, share ideas and leverage each others strengths to reach new heights together. Let's work together and create a brighter future for us all.",
  },
  {
    key: '3',
    title: 'The best app to increase your productivity',
    content: 'Boost your productivity and streamline your workday with our cutting-edge app. Stay organized, prioritize tasks, and never miss a deadline. Get more done in less time and achieve your goals faster than ever before.',
  },
]

const HHome = () => {
    return (
        <div id='home' className="heroBlock">
            <Carousel >
               {items.map(i=>{
                return(
                    <div className='container-fluid' key={i.key}>
                        <div className='content'>
                           <h1>{i.title}</h1>
                           <p>{i.content}</p> 
                           <div className='btnHolder'>
                           <Button type="primary" size='large'>Learn More</Button>
                           <Button size='large' ><li className="fas fa-desktop"></li>Watch a demo</Button>
                           </div>
                        </div>
                    </div>
                )
               }

               )

               }
            </Carousel>
        </div>
    );
}

export default HHome;