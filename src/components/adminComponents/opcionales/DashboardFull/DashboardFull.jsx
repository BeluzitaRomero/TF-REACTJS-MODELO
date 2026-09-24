import { Link, useNavigate } from "react-router-dom";
import "./DashboardFull.css";
import { useAuth } from "../../../../context/AuthContext";
import { ProductAdminListContainer } from "../ProductAdminList/ProductAdminListContainer";

export const DashboardFull = () => {
  const { logout } = useAuth();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>Panel de administración</h2>

        <div className="header-actions">
          <Link className="btn btn-secondary" to="/">
            Volver a la tienda
          </Link>
          <button className="btn bg-delete primary" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <section className="dashboard-help">
        <h3>Ayuda</h3>
        <p>Desde este panel podés gestionar los productos de la tienda.</p>
      </section>

      <section className="dashboard-actions">
        <h3>Gestión de productos</h3>

        <div className="actions-grid">
          <Link to="/admin/products/new" className="action-card">
            ➕ Cargar
          </Link>
        </div>
      </section>

      <ProductAdminListContainer />
    </div>
  );
};
