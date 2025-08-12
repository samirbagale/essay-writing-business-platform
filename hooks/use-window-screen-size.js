import { useEffect, useState } from 'react';

const useWindowScreenSize = () => {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    function handleResize() {
      setDimension({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);

    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [setDimension]);

  return dimension;
};

export default useWindowScreenSize;
