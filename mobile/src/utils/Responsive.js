import { useWindowDimensions } from 'react-native';

export const READABLE_WIDTH = 820;
export const WIDE_WIDTH = 1200;

export const useLayout = () => {
  const { width, height } = useWindowDimensions();
  const landscape = width > height;
  const wide = width >= 720;
  return {
    width,
    height,
    landscape,
    wide,
    rail: wide || (landscape && width >= 560),
    columns: width >= 1100 ? 3 : wide ? 2 : 1,
  };
};
