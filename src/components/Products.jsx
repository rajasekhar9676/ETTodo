import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Products = () => {
  const [products, setProducts] = useState([]);

//   useEffect(() => {
//     // Fetch all products from the backend
//     axios
//       .get('http://localhost:5000/api/products/getProducts')
//       .then((response) => {
//         setProducts(response.data);
//       })
//       .catch((error) => {
//         console.error('There was an error fetching the products!', error);
//       });
//   }, []);


  useEffect(()=>{
    const getProducts=async()=>{
        try{
            const response= await axios.get('http://localhost:5000/api/products/getProducts')
            setProducts(response.data)
        }
        catch(error){
            console.log('error',error.message)
            alert(error.message)
        }
    }
    getProducts()
  },[])

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">All Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <div key={product._id} className="border p-4 rounded-md">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover mb-4 rounded-md"
            />
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="text-gray-600">{product.description}</p>
            <p className="text-green-500 font-bold">${product.price}</p>
            <p className="text-gray-500">Available: {product.quantity}</p>
            <button className="bg-green-500 text-white px-4 py-2 mt-4 rounded-md">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;


