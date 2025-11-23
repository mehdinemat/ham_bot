import React, { useCallback } from 'react'
import { debounce } from 'lodash';

const DebouncedInput = () => {

  const debouncedSetInputValue = useCallback(debounce(setInputValue, 300), []);

  const handleInputChange = (event) => {
    debouncedSetInputValue(event.target.value);
  };


  return (
    <div>

    </div>
  )
}

export default DebouncedInput
