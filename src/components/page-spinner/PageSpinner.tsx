import { Flex } from 'antd';
import { ClockLoader } from 'react-spinners';
import { useTheme } from 'styled-components';

const PageSpinner = () => {


  return (
    <Flex align="center" justify="center" style={{ height: '100vh', width: '100vw' }}>
      <ClockLoader size={60} color={'#1e81b0'} />
    </Flex>
  );
};

export default PageSpinner;
