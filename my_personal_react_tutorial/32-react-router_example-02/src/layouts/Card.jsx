import {Link} from "react-router-dom";

function Card({product, role}){
  return <div className="card">
    <div className="card-header">
      <img src="" alt="" className="card-image" />
      <h2 className="card-title">{product.title}</h2>
    </div>
    <div className="card-body">
      <h4 className="">{product.category}</h4>
      <p className="">{product.description.slice(0, 100) + "..."}</p>
      <h4 className="">{product.stock > 0 ? "In stock" : "Out of stock"}</h4>
      <h2 className="">${product.price} only</h2>
    </div>
    <div className="card-footer">
      {
        role === "admin" ?
        <>
          <Link to="/admin/edit-product">Edit</Link>
          <Link to="/admin/delete-product">Delete</Link>
        </>
        :
        <>
          <Link to="/user/add-to-wishlist">Add to Wishlist</Link>
          <Link to="/user/add-to-cart">Add to Cart</Link>
        </>
      }
    </div>
  </div>
}

export default Card;