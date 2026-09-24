import { useEffect, useState } from "react";
import {
  deleteProduct,
  getProducts,
} from "../../../../services/productsService";
import { ProductAdminList } from "./ProductAdminList";

export const ProductAdminListContainer = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => console.error(error));
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);

      const updatedProducts = await getProducts();
      setProducts(updatedProducts);
    } catch (error) {
      console.log(error);
    }
  };

  return <ProductAdminList products={products} onDelete={handleDelete} />;
};
