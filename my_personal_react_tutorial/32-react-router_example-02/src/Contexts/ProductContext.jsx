import {useState, useEffect, createContext} from "react";

const ProductContext = createContext();

function ProductContextProvider({children}){
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const url = "https://dummyjson.com/products";
    fetch(url)
    .then(response => {
      return response.json();
    })
    .then(data => {
      setProducts(data["products"]);
    })
    .catch(err => {
      console.error("Unable to fetch data, error: " + err.message);
      return false;
    })
  }, []);
  const findProduct = (sku) => {
    const productFound = products.find(product => product.sku === sku);
    if(typeof productFound !== "object"){
      return {};
    }
    return productFound;
  }
  const addProduct = (data) => {
    const productFound = findProduct(data.sku);
    if(Object.keys(productFound).length > 0){
      alert("Product already exists!");
      return false;
    }
    try{
      setProducts(prev => {
        const newList = [...prev];
        newList.push(data);
        return newList;
      });
      alert("Product has been added!");
      return true;
    }catch(err){
      alert("Unable to add the product, error:", err.message);
      return false;
    }
  };
  const editProduct = (data) => {
    const productFound = findProduct(data.sku);
    if(Object.keys(productFound).length === 0){
      alert("No such product found!");
      return false;
    }
    try{
      setProducts(prev => {
        const updatedList = [...prev];
        return updatedList.map(prod => {
          if(prod.sku === data.sku){
            return data;
          }else{
            return prod;
          }
        })
      });
      alert("Product details have been updated!");
      return true;
    }catch(err){
      console.error(err.message);
      alert("Unable to update the product!");
      return false;
    }
  };
  const deleteProduct = (sku) => {
    const productFound = findProduct(sku);
    if(Object.keys(productFound).length === 0){
      alert("No such product found!");
      return false;
    }
    try{
      setProducts(prev => {
        const updatedList = [...prev];
        return updatedList.filter(prod => prod.sku !== sku);
      });
      alert("Product has been deleted!");
      return true;
    }catch(err){
      console.error(err.message);
      alert("Unable to delete the product!");
      return false;
    }
  }

  return <ProductContext.Provider value={{products, findProduct, addProduct, editProduct, deleteProduct}}>
    {children}
  </ProductContext.Provider>
}

export {ProductContext, ProductContextProvider};