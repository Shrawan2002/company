import { useEffect } from 'react';

const CalculatedValueHandler = ({ row, calculatedValue, handleInputChange }) => {
  useEffect(() => {
     console.log("vthbjnn",row);
     console.log("vthbjnn",calculatedValue);
      handleInputChange(row._id, 'result', calculatedValue);
   
  }, [calculatedValue]);
  return null; 
};

export default CalculatedValueHandler;
