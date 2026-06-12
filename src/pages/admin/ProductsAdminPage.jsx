import Swal from "sweetalert2";
import { useState, useEffect } from "react";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import AdminLayout from "../../layouts/AdminLayout";
import { products } from "../../data/products";
import { toast } from "react-toastify";

const ProductsAdminPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem("storeSettings"));

    if (savedSettings?.theme) {
      setTheme(savedSettings.theme);
    }
  }, []);

  const [productsList, setProductsList] = useState(() => {
    const savedProducts = localStorage.getItem("products");

    return savedProducts ? JSON.parse(savedProducts) : products;
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(productsList));
  }, [productsList]);
  const [search, setSearch] = useState("");

  const [newProduct, setNewProduct] = useState({
    title: "",
    category: "",
    price: "",
    image: "",
    description: "",
  });

  const [editingId, setEditingId] = useState(null);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete Product?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#f97316",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete",
    });

    if (!result.isConfirmed) {
      return;
    }

    const updatedProducts = productsList.filter((product) => product.id !== id);

    setProductsList(updatedProducts);

    toast.success("Product deleted successfully");
  };

  const handleEdit = (product) => {
    setNewProduct({
      title: product.title,
      category: product.category,
      price: product.price,
      image: product.image || "",
      description: product.description || "",
    });

    setEditingId(product.id);
  };

  const generateDescription = () => {
    if (!newProduct.title || !newProduct.category) {
      toast.error("Enter product title and category first");
      return;
    }

    const generatedText = `Experience the quality of ${newProduct.title}. Designed for customers who value style, performance, and reliability, this ${newProduct.category.toLowerCase()} product delivers excellent functionality while maintaining a modern and attractive design. Perfect for everyday use.`;

    setNewProduct({
      ...newProduct,
      description: generatedText,
    });

    toast.success("AI description generated!");
  };

  const handleAddProduct = () => {
    if (!newProduct.title || !newProduct.category || !newProduct.price) {
      toast.error("Please fill all required fields");
      return;
    }

    if (editingId) {
      const updatedProducts = productsList.map((product) =>
        product.id === editingId
          ? {
              ...product,
              ...newProduct,
              price: Number(newProduct.price),
            }
          : product,
      );

      setProductsList(updatedProducts);

      toast.success("Product updated successfully!");

      setEditingId(null);
    } else {
      const product = {
        id: Date.now(),
        title: newProduct.title,
        category: newProduct.category,
        price: Number(newProduct.price),
        image: newProduct.image,
        description: newProduct.description,
      };

      setProductsList([...productsList, product]);

      toast.success("Product added successfully");
    }

    setNewProduct({
      title: "",
      category: "",
      price: "",
      image: "",
      description: "",
    });
  };

  const filteredProducts = productsList.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return (
      <AdminLayout>
        <LoadingSpinner />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
        <h1
          className={`text-4xl font-bold ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
        >
          Products Management
        </h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`border rounded-xl px-4 py-3 ${
            theme === "dark"
              ? "bg-gray-700 text-white border-gray-600"
              : "bg-white text-black"
          }`}
        />
      </div>

      <div
        className={`rounded-2xl shadow-lg p-6 mb-8 ${
          theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Product Title"
            value={newProduct.title}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                title: e.target.value,
              })
            }
            className={`border rounded-xl px-4 py-3 ${
              theme === "dark"
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black"
            }`}
          />

          <input
            type="text"
            placeholder="Category"
            value={newProduct.category}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                category: e.target.value,
              })
            }
            className={`border rounded-xl px-4 py-3 ${
              theme === "dark"
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black"
            }`}
          />

          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                price: e.target.value,
              })
            }
            className={`border rounded-xl px-4 py-3 ${
              theme === "dark"
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black"
            }`}
          />

          <input
            type="text"
            placeholder="Image URL"
            value={newProduct.image}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                image: e.target.value,
              })
            }
            className={`border rounded-xl px-4 py-3 ${
              theme === "dark"
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black"
            }`}
          />

          <textarea
            placeholder="Product Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                description: e.target.value,
              })
            }
            rows={5}
            className="border rounded-xl px-4 py-3 md:col-span-2"
          />
        </div>

        <button
          onClick={generateDescription}
          className="mt-4 bg-blue-500 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold mr-3"
        >
          Generate Description
        </button>

        <button
          onClick={handleAddProduct}
          className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold"
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </div>
      <div
        className={`rounded-2xl shadow-lg overflow-x-auto ${
          theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <table className="w-full">
          {" "}
          <thead className="bg-black text-white">
            <tr>
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Products</th>
              <th className="p-4 text-left">Category</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr
                key={product.id}
                className={`border-b ${
                  theme === "dark" ? "border-gray-700" : ""
                }`}
              >
                <td className="p-4">#{product.id.toString().slice(-4)}</td>{" "}
                <td className="p-4">{product.title}</td>
                <td className="p-4">{product.category}</td>
                <td className="p-4">{product.price}</td>
                <td className="p-4">
                  <div className="flex flex-col md:flex-row gap-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default ProductsAdminPage;
