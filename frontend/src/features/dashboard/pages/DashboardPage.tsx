import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function DashboardPage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // 🔹 PRODUCTS FROM BACKEND
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3001/products");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, []);

  // 🔥 CART STATE
  const [cart, setCart] = useState<any[]>([]);

  // 🔥 TAMBAH KE CART
  const handleAddToCart = (product: any) => {
    setCart((prev) => [...prev, product]);
  };

  // 🔥 HAPUS ITEM
  const handleRemoveFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // 🔥 TOTAL HARGA
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  // 🔥 CHECKOUT KE BACKEND
  const handleCheckout = async () => {
    try {
      await axios.post("http://localhost:3001/orders", {
        userId: user.id,
        total: totalPrice,
      });

      alert("Checkout berhasil!");
      setCart([]);
    } catch (err) {
      console.error(err);
      alert("Checkout gagal");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard 🚀</h1>
          <p className="text-gray-600">
            Welcome, <span className="font-semibold">{user.username}</span>
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => navigate("/profile")}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            Profile
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>

      {/* PRODUCT LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow p-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover rounded-lg mb-4"
            />

            <h2 className="text-lg font-semibold">{product.name}</h2>

            <p className="text-blue-600 font-bold">
              Rp {product.price.toLocaleString()}
            </p>

            <button
              onClick={() => handleAddToCart(product)}
              className="mt-3 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
            >
              Tambah ke Keranjang
            </button>
          </div>
        ))}
      </div>

      {/* CART SECTION */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Keranjang ({cart.length})
        </h2>

        {cart.length === 0 ? (
          <p className="text-gray-500">Keranjang kosong</p>
        ) : (
          <div>
            <div className="space-y-2">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-3 rounded-lg shadow flex justify-between items-center"
                >
                  <div>
                    <span className="block">{item.name}</span>
                    <span className="text-sm text-gray-500">
                      Rp {item.price.toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={() => handleRemoveFromCart(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>

            {/* TOTAL */}
            <div className="mt-4 text-lg font-semibold">
              Total: Rp {totalPrice.toLocaleString()}
            </div>

            {/* CHECKOUT */}
            <button
              onClick={handleCheckout}
              className="mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}