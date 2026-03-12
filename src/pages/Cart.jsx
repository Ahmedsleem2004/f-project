import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { FaRegTrashAlt } from "react-icons/fa";
import { LuNotebookText } from "react-icons/lu";
import { MdDeliveryDining } from "react-icons/md";
import { GiShoppingBag } from "react-icons/gi";
import loading from "../assets/Loading.gif";
import ShoppingAnimation from "../assets/Shopping.gif";
import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

const Cart = ({ location, getLocation }) => {
  const {
    cartItem,
    updateQuantity,
    deleteItem,
    promoCode,
    setPromoCode,
    applyPromo,
    checkout,
    itemsTotal,
    deliveryCharge,
    handlingCharge,
    grandTotal,
    discount,
  } = useCart();

  const { user } = useUser();
  const [loadingState, setLoadingState] = useState(false);

  if (!cartItem) return null;

  const handleCheckout = () => {
    if (!cartItem?.length) return;

    setLoadingState(true);

    setTimeout(() => {
      checkout();
      setLoadingState(false);
    }, 1500);
  };

  return (
    <div className="mt-10 max-w-7xl mx-auto px-4 mb-10">

      {cartItem?.length > 0 ? (

        <div>

          <h1 className="font-bold text-2xl">
            My Cart ({cartItem?.length})
          </h1>

          {/* cart items */}

          <div className="mt-10 space-y-4">

            {cartItem.map((item) => (

              <div
                key={item.id}
                className="bg-gray-100 p-5 rounded-md flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >

                {/* image + title */}

                <div className="flex items-center gap-4">

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-20 h-20 rounded-md"
                  />

                  <div>

                    <h1 className="max-w-xs md:max-w-md line-clamp-2">
                      {item.title}
                    </h1>

                    <p className="text-red-500 font-semibold text-lg">
                      ${item.price}
                    </p>

                  </div>

                </div>

                {/* quantity + delete */}

                <div className="flex items-center gap-4">

                  <div className="bg-red-500 text-white flex gap-4 px-3 py-1 rounded-md font-bold text-xl">

                    <button
                      onClick={() => updateQuantity(item.id, "decrease")}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, "increase")}
                    >
                      +
                    </button>

                  </div>

                  <span
                    className="hover:bg-white/60 transition-all rounded-full p-3 hover:shadow-xl"
                    onClick={() => deleteItem(item.id)}
                  >
                    <FaRegTrashAlt className="text-red-500 text-xl cursor-pointer" />
                  </span>

                </div>

              </div>

            ))}

          </div>

          {/* delivery + bill */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10">

            {/* delivery info */}

            <div className="bg-gray-100 rounded-md p-7 space-y-3">

              <h1 className="text-gray-800 font-bold text-xl">
                Delivery Info
              </h1>

              <div className="flex flex-col space-y-1">
                <label>Full Name</label>

                <input
                  type="text"
                  className="p-2 rounded-md"
                  value={user?.fullName || ""}
                  readOnly
                />

              </div>

              <div className="flex flex-col space-y-1">

                <label>Address</label>

                <input
                  type="text"
                  className="p-2 rounded-md"
                  value={
                    location?.road ||
                    location?.city ||
                    location?.town ||
                    ""
                  }
                  readOnly
                />

              </div>

              <div className="flex flex-col md:flex-row gap-5">

                <div className="flex flex-col w-full">
                  <label>State</label>

                  <input
                    type="text"
                    className="p-2 rounded-md"
                    value={location?.state || ""}
                    readOnly
                  />

                </div>

                <div className="flex flex-col w-full">

                  <label>PostCode</label>

                  <input
                    type="text"
                    className="p-2 rounded-md"
                    value={location?.postcode || ""}
                    readOnly
                  />

                </div>

              </div>

              <div className="flex flex-col md:flex-row gap-5">

                <div className="flex flex-col w-full">

                  <label>Country</label>

                  <input
                    type="text"
                    className="p-2 rounded-md"
                    value={location?.country || ""}
                    readOnly
                  />

                </div>

                <div className="flex flex-col w-full">

                  <label>Phone Number</label>

                  <input
                    type="text"
                    placeholder="Enter Your Phone Number"
                    className="p-2 rounded-md"
                  />

                </div>

              </div>

              <button className="bg-red-500 text-white py-2 rounded-md w-full">
                Submit
              </button>

              <div className="text-center text-gray-600">
                -----------OR-----------
              </div>

              <button
                onClick={getLocation}
                className="bg-red-500 text-white py-2 rounded-md w-full"
              >
                Detect Location
              </button>

            </div>

            {/* bill details */}

            <div className="bg-white border border-gray-100 shadow-xl rounded-md p-7 space-y-3 h-max">

              <h1 className="text-gray-800 font-bold text-xl">
                Bill Details
              </h1>

              <div className="flex justify-between items-center">

                <h1 className="flex gap-1 items-center text-gray-700">
                  <LuNotebookText /> Items Total
                </h1>

                <p>${itemsTotal?.toFixed(2)}</p>

              </div>

              <div className="flex justify-between items-center">

                <h1 className="flex gap-1 items-center text-gray-700">
                  <MdDeliveryDining /> Delivery Charge
                </h1>

                <p className="text-red-500 font-semibold">
                  {deliveryCharge === 0
                    ? "FREE"
                    : `$${deliveryCharge?.toFixed(2)}`}
                </p>

              </div>

              <div className="flex justify-between items-center">

                <h1 className="flex gap-1 items-center text-gray-700">
                  <GiShoppingBag /> Handling Charge
                </h1>

                <p className="text-red-500 font-semibold">
                  ${handlingCharge?.toFixed(2)}
                </p>

              </div>

              <hr />

              {discount > 0 && (

                <div className="flex justify-between text-green-600 font-semibold">
                  <h1>Discount</h1>
                  <p>- ${discount?.toFixed(2)}</p>
                </div>

              )}

              <div className="flex justify-between items-center">

                <h1 className="font-semibold text-lg">
                  Grand Total
                </h1>

                <p className="font-semibold text-lg">
                  ${grandTotal?.toFixed(2)}
                </p>

              </div>

              <div>

                <h1 className="font-semibold text-gray-700 mt-5 mb-3">
                  Apply Promo Code
                </h1>

                <div className="flex gap-3">

                  <input
                    type="text"
                    className="p-2 rounded-md w-full"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />

                  <button
                    onClick={applyPromo}
                    className="border px-4 rounded-md"
                  >
                    Apply
                  </button>

                </div>

              </div>

              <button
                onClick={handleCheckout}
                disabled={loadingState}
                className={`bg-red-500 text-white py-2 rounded-md w-full mt-3 ${
                  loadingState
                    ? "opacity-60 cursor-not-allowed"
                    : ""
                }`}
              >
                {loadingState
                  ? "Processing..."
                  : "Proceed To Checkout"}
              </button>

            </div>

          </div>

        </div>

      ) : (

        <div className="flex flex-col gap-3 justify-center items-center min-h-[60vh]">

          <img
            src={ShoppingAnimation}
            alt="Empty Cart"
            className="w-64 h-64 object-contain"
          />

          <Link
            to="/products"
            className="text-blue-500 underline"
          >
            Go to Shopping :)
          </Link>

        </div>

      )}

    </div>
  );
};

export default Cart;