import { useParams,useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {useCart} from "../components/CartContext"
import AddToCart from "./AddToCart";
function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const {addToCart} =useCart();
  const navigate= useNavigate()

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (!product) return <h2>Product not found</h2>;

  return (
    <div>
      <img src={product.imageUrl} width="300" />
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <h3>₹{product.price}</h3>
      <p>Category: {product.category?.name}</p>
      <button onClick={()=>{addToCart(product) 
        navigate("/Cart")}
      } className="btn btn-primary">Add to Cart</button>
    </div>
  );
}

export default ProductDetails;

