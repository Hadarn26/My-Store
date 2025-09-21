

export const getProducts = () => {
    const storedData = localStorage.getItem('products');
    if (storedData) {
        return Promise.resolve(JSON.parse(storedData));
    }

    else {
        return fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(product => 
            {
                localStorage.setItem('products', JSON.stringify(product));
                return product;
            })
    }

}