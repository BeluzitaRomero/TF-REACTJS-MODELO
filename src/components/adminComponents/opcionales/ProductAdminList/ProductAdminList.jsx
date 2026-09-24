import { Link } from "react-router-dom";
import "./ProductAdminList.css";

export const ProductAdminList = ({ products, onDelete }) => {
  return (
    <section className="products-admin">
      <div className="products-admin-header">
        <div>
          <h3>Productos cargados</h3>
        </div>

        <span className="products-count">{products.length} productos</span>
      </div>

      <div className="products-admin-list">
        {products.map((product) => (
          <article className="product-admin-item" key={product.id}>
            <img
              className="product-admin-image"
              src={product.image}
              alt={product.name}
            />

            <div className="product-admin-info">
              <h4>{product.name}</h4>
              <p className="product-admin-category">{product.category}</p>
              <p className="product-admin-price">${product.price}</p>
            </div>

            <div className="product-admin-actions">
              <Link
                to={`/admin/products/edit/${product.id}`}
                className="btn bg-primary"
              >
                Editar
              </Link>

              <button
                className="btn bg-delete"
                onClick={() => onDelete(product.id)}
              >
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
