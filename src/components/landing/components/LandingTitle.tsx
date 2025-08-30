import { Typography } from 'antd';

const { Title } = Typography;

const LandingTitle = ({ title }: { title: string }) => {
  return (
    <Title className="landing-title">
      {title.split(' ').map((word, index) => 
        word === 'My' ? (
          <span key={index} className="highlight">My</span>
        ) : (
          word + ' '
        )
      )}
      <span className="highlight">Portfolio</span>
    </Title>
  );
};

export default LandingTitle;