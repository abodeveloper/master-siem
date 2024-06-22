import { Flex } from 'antd';
import { ClockLoader } from 'react-spinners';

const PageSpinner = () => {
  return (
    <Flex align="center" justify="center" style={{ height: '100vh', width: '100vw' }}>
      <ClockLoader size={70} color={'#0D62FB'} />
    </Flex>
  );
};

export default PageSpinner;
