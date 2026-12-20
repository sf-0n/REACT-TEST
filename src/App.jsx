import "./App.css";
import { useState } from "react";

import ProductCard from "./components/ProductCard";

function App() {

  const [Products, setProducts] = useState([]);

  const [productName,setProductName] = useState("");
  const [price,setPrice] = useState(0);
  const [stock,setStock] = useState(0);


  const AddProduct = (e) => {
    e.preventDefault();
    setProducts((Products) => [...Products, { id: Date.now(), name: productName, price: price, stock: stock }]);
  }

  const deleteProduct = (id) => {
    setProducts((Products) => Products.filter((p) => p.id !== id));
  }

  return (
    <>
      <input name="SearchBox" className='InputBox' type="text" placeholder="Please Enter Keyword To Search" style={{ width: "100%", height: "40px" }} />

      <form className="ProductControlContainer">
        <input name="productName" className='InputBox' type="text" placeholder="Name" style={{ width: "40%", height: "100%" }} value={productName} onChange={(e) => setProductName(e.target.value)} />
        <input name="productPrice" className='InputBox' type="number" placeholder="Price" style={{ width: "20%", height: "100%" }} min={0} value={price} onChange={(e) => setPrice(e.target.value)} />
        <input name="productStock" className='InputBox' type="number" placeholder="Stock" style={{ width: "20%", height: "100%" }} min={0} value={stock} onChange={(e) => setStock(e.target.value)} />
        <button onClick={(e) => AddProduct(e)} type="submit" style={{ width: "20%", height: "100%"}} >Ajouter</button>
      </form>

      <div className="ProductListContainer">
        {Products.map((p) => <ProductCard key={p.id} {...p} onDelete={deleteProduct} />)}
      </div>
    </>
  );
}

export default App;
