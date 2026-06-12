import { Link} from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const ProductCard = ({product }) => {
    const { theme } = useTheme();

    return(
        <Link
          to={`/products/${product.id}`}
className={`block rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300 ${
  theme === "dark"
    ? "bg-gray-800 text-white"
    : "bg-white text-black"
}`}
>
            {/* Product Image */}
            {product.image && (
            <img
            src={product.image}
            alt={product.title}
            className="w-full h-64 object-cover"/>
            )}

            {/* Product Content*/}
            <div className="p-5">
                <h2 className="text-2xl font-bold mb-2">
                    {product.title}

                </h2>

<p
  className={`mb-4 ${
    theme === "dark"
      ? "text-gray-300"
      : "text-gray-500"
  }`}
>                    {product.category}

                </p>

                <div className="flex items-center justify-between">
                    <span className="text-orange-500 text-xl font-bold">
                        ₵{product.price}
                    </span>

<button
  className={`px-5 py-2 rounded-lg text-white transition duration-300 ${
    theme === "dark"
      ? "bg-orange-500 hover:bg-orange-600"
      : "bg-black hover:bg-orange-500"
  }`}
>                        Add To Cart
                    </button>

                </div>
            </div>
        </Link>
    );
};

export default ProductCard;