import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const useQueryParams = () => {
    const [state, setState] = useState();
    const location = useLocation();

    useEffect(() => {
        setState(new URLSearchParams(window.location.search));
    }, [location]);
    return state;
};

export default useQueryParams;