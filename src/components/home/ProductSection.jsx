import { Link } from "react-router-dom";
import { FiShoppingCart, FiStar } from "react-icons/fi";

const products = [
  {
    id: 1,
    name: "Fresh Red Apples",
    category: "Fresh Fruits",
    price: 120,
    oldPrice: 150,
    rating: 4.8,
    image: "photo-1560806887-1e4cd0b6cbd6",
  },
  {
    id: 2,
    name: "Fresh Milk",
    category: "Dairy Products",
    price: 60,
    oldPrice: 70,
    rating: 4.7,
    image: "photo-1563636619-e9143da7973b",
  },
  {
    id: 3,
    name: "Organic Vegetables",
    category: "Vegetables",
    price: 80,
    oldPrice: 100,
    rating: 4.9,
    image: "photo-1540420773420-3366772f4999",
  },
  {
    id: 4,
    name: "Fresh Bread",
    category: "Bakery",
    price: 45,
    oldPrice: 55,
    rating: 4.6,
    image: "photo-1509440159596-0249088772ff",
  },
];

const ProductSection = () => {
  return (
    <section className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-secondary text-sm font-semibold">
              CUSTOMER FAVOURITES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mt-2">
              Popular Products
            </h2>
            <p className="text-gray-500 mt-2">
              Handpicked products from your local stores.
            </p>
          </div>

          <Link
            to="/products"
            className="hidden sm:block text-primary font-semibold hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-card rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition duration-300"
            >
              <div className="relative">
                <img
                  src={`https://images.unsplash.com/${product.image}?w=500&h=400&fit=crop`}
                  alt={product.name}
                  className="w-full h-36 sm:h-52 object-cover"
                />

                <span className="absolute top-3 left-3 bg-accent text-white text-xs px-3 py-1 rounded-full">
                  Local Pick
                </span>
              </div>

              <div className="p-3 sm:p-5">
                <p className="text-xs text-gray-500">{product.category}</p>

                <h3 className="font-bold text-gray-900 mt-2">{product.name}</h3>

                <div className="flex items-center gap-1 mt-2 text-yellow-500 text-sm">
                  <FiStar fill="currentColor" />
                  <span className="text-gray-600">{product.rating}</span>
                </div>

                <div className="flex items-center gap-2 mt-3">
                  <span className="text-lg font-bold text-gray-900">
                    ₹{product.price}
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ₹{product.oldPrice}
                  </span>
                </div>

                <button className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl mt-4 text-sm font-semibold hover:bg-secondary hover:cursor-pointer transition">
                  <FiShoppingCart />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
