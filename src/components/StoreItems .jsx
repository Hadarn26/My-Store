import React, { useState, useEffect } from 'react';
import { getProducts } from '../service/store';

export function StoreItems() {
    const [data, setData] = useState([]);

    useEffect(() => { getProducts().then(product=>{setData(product)})}, []);

    console.log(data);
}

export default StoreItems;
