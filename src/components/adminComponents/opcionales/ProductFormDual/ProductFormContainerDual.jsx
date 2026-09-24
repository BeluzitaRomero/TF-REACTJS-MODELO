import { useNavigate, useParams } from "react-router-dom";
import "./ProductFormContainerDual.css";
import { useEffect, useState } from "react";
import { ProductFormUI } from "../../ProductFormUI";
import { validateProduct } from "../../../../utils/validateProduct";
import { uploadImage } from "../../../../services/uploadImage";
import {
  createProduct,
  getProductById,
  updateProduct,
} from "../../../../services/productsService";

/* -------------------------------------------------------------------------- */
/*                     EDITAR EL utils/validateProduct.js                     */
/* -------------------------------------------------------------------------- */
//En el caso de utilizar este formulario con doble uso (carga y edicion) el
//archivo que valida las entradas del producto deberia evaluar el caso
//de la imagen existente.
//Evalua file, para la carga de foto nueva y product.image cuando viene de DB
export const ProductFormContainerDual = () => {
  //Para el edit
  const { id } = useParams();

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });

  //Si hay id porque es para editar
  useEffect(() => {
    if (!id) return;

    setLoading(true);
    getProductById(id)
      .then((data) => {
        setProduct(data);
      })
      .catch((err) => setErrors({ general: err.message }))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0] || null;
    setFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    //modificamos los estados para el "loading mientras se procesa"
    setErrors({});
    setLoading(true);

    //validar
    const newErrors = validateProduct({ ...product, file });
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      //Ahora maneja 2 casos: nuevo y edit. La imagen puede existir
      let imageUrl = product.image;

      if (file) {
        //subir la imagen
        imageUrl = await uploadImage(file);
      }

      //armar el producto completo
      const productData = {
        ...product,
        price: Number(product.price),
        image: imageUrl,
      };

      if (id) {
        await updateProduct(id, productData);
        navigate(`/admin/products/success/${id}`, { replace: true });
      } else {
        //alta
        const newId = await createProduct(productData);
        //vaciar
        setProduct({ name: "", price: "", category: "", description: "" });
        setFile(null);
        navigate(`/admin/products/success/${newId}`, { replace: true });
      }
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProductFormUI
      product={product}
      errors={errors}
      loading={loading}
      onChange={handleChange}
      onFileChange={handleFileChange}
      onSubmit={handleSubmit}
    />
  );
};
