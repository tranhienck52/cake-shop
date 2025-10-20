import React, { useState, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link, useNavigate, useOutletContext } from "react-router-dom"; // ✅ lấy userInfo từ context
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useCart } from "../../context/CartContext";
import { checkoutOrder } from "../../api/orderApi";
import { toast } from "react-toastify";
import { getAllDiscounts, applyDiscount } from "../../api/discountApi";
import { parse } from "date-fns";

export default function Checkout() {
  const { cart, clearCart, setCart, setCartId } = useCart();
  const { userInfo } = useOutletContext(); // ✅ Lấy thông tin user từ context
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("");
  const [tab, setTab] = useState("delivery");
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState("ASAP");
  const [note, setNote] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [discountCode, setDiscountCode] = useState("");
  const [discountValue, setDiscountValue] = useState(0);
  const [availableDiscounts, setAvailableDiscounts] = useState([]);

  // --- Địa chỉ ---
  const [locations, setLocations] = useState([]);
  const [province, setProvince] = useState("");
  const [district, setDistrict] = useState("");
  const [ward, setWard] = useState("");
  const [street, setStreet] = useState("");
  const [shippingFee, setShippingFee] = useState(0);

  // 🟢 Hà Nội inner districts
  const innerHaNoiDistricts = [
    "Quận Ba Đình",
    "Quận Hoàn Kiếm",
    "Quận Đống Đa",
    "Quận Hai Bà Trưng",
    "Quận Tây Hồ",
    "Quận Cầu Giấy",
    "Quận Thanh Xuân",
    "Quận Hoàng Mai",
    "Quận Long Biên",
    "Quận Hà Đông",
    "Quận Nam Từ Liêm",
    "Quận Bắc Từ Liêm",
  ];

  // 🟢 Lấy danh sách tỉnh
  // useEffect(() => {
  //   fetch("https://provinces.open-api.vn/api/?depth=3")
  //     .then((res) => res.json())
  //     .then((data) => setLocations(data))
  //     .catch((err) => console.error("Error fetching provinces:", err));
  // }, []);

  useEffect(() => {
    const fetchDiscounts = async () => {
      try {
        const discounts = await getAllDiscounts();
        console.log("Discounts from API:", discounts); // Debug API response
        const now = new Date();
        // Lọc mã đang hoạt động
        const activeDiscounts = discounts.filter((discount) => {
          try {
            const startDate = parse(
              discount.startDate,
              "dd/MM/yyyy",
              new Date()
            );
            const endDate = parse(discount.endDate, "dd/MM/yyyy", new Date());
            return discount.activated && startDate <= now && endDate >= now;
          } catch (error) {
            console.error(
              `Error parsing dates for discount ${discount.code}:`,
              error
            );
            return false;
          }
        });
        console.log("Active Discounts:", activeDiscounts); // Debug filtered discounts
        setAvailableDiscounts(activeDiscounts);
      } catch (err) {
        console.error("Error fetching discounts:", err);
        toast.error("Không thể tải danh sách mã giảm giá!");
      }
    };

    fetchDiscounts();

    // Lấy danh sách tỉnh/thành
    fetch("https://provinces.open-api.vn/api/?depth=3")
      .then((res) => res.json())
      .then((data) => setLocations(data))
      .catch((err) => console.error("Error fetching provinces:", err));
  }, []);

  const districts = locations.find((p) => p.name === province)?.districts || [];
  const wards = districts.find((d) => d.name === district)?.wards || [];

  // 🟢 Đồng bộ userInfo vào form checkout
  useEffect(() => {
    if (userInfo) {
      setFullName(userInfo.fullName || "");
      setPhoneNumber(userInfo.phoneNumber || "");

      if (userInfo.address) {
        const parts = userInfo.address.split(",").map((p) => p.trim());
        setStreet(parts[0] || "");
        setWard(parts[1] || "");
        setDistrict(parts[2] || "");
        setProvince(parts[3] || "");
      }
    }
  }, [userInfo]);

  // --- Tính tổng tiền giỏ hàng ---
  const cartTotal = cart
    ? cart.cartDetails.reduce((acc, item) => {
        const price =
          item.productSize?.promotionalPrice ??
          item.product?.promotionalPrice ??
          0;
        return acc + price * item.productQuantity;
      }, 0)
    : 0;

  // --- Tính giảm giá ---
  const calculateDiscount = () => {
    if (!discountValue) return 0;
    // Giả định: value <= 100 là phần trăm, > 100 là số tiền cố định
    if (discountValue <= 100) {
      return (cartTotal * discountValue) / 100; // Giảm theo phần trăm
    } else {
      return discountValue; // Giảm số tiền cố định
    }
  };

  const discountAmount = calculateDiscount();
  const total = cartTotal + shippingFee - discountAmount;

  // --- Shipping fee ---
  useEffect(() => {
    if (tab === "delivery") {
      if (cartTotal >= 500000) {
        setShippingFee(0);
      } else if (province === "Thành phố Hà Nội") {
        if (innerHaNoiDistricts.includes(district)) {
          setShippingFee(15000);
        } else {
          setShippingFee(30000);
        }
      } else if (province) {
        setShippingFee(50000);
      } else {
        setShippingFee(0);
      }
    } else {
      setShippingFee(0);
    }
  }, [province, district, tab, cartTotal]);

  // --- Áp dụng mã giảm giá ---
  const handleApplyDiscount = async (code = discountCode) => {
    if (!code) {
      toast.error("Vui lòng nhập hoặc chọn mã giảm giá!");
      return;
    }
    try {
      const response = await applyDiscount(code);
      if (response && response.code) {
        setDiscountValue(response.value);
        setDiscountCode(response.code);
        toast.success(
          `Áp dụng mã ${response.code} thành công! Giảm ${
            response.value <= 100
              ? `${response.value}%`
              : `${response.value.toLocaleString("vi-VN")}đ`
          }`
        );
      } else {
        setDiscountValue(0);
        toast.error("Mã giảm giá không hợp lệ!");
      }
    } catch (err) {
      setDiscountValue(0);
      toast.error(err.message || "Lỗi khi áp dụng mã giảm giá!");
    }
  };

  // --- Chọn mã từ dropdown ---
  const handleSelectDiscount = (code) => {
    setDiscountCode(code);
    if (code) {
      handleApplyDiscount(code);
    } else {
      setDiscountValue(0); // Reset nếu không chọn mã
    }
  };

  // ✅ Hàm đặt hàng
  const handleCheckout = async () => {
    if (
      !fullName ||
      !phoneNumber ||
      !street ||
      !province ||
      !district ||
      !ward
    ) {
      toast.error("Vui lòng nhập đầy đủ thông tin giao hàng!");
      return;
    }

    if (!paymentMethod) {
      toast.error("Vui lòng chọn phương thức thanh toán!");
      return;
    }

    try {
      const deliveryAddress = `${street}, ${ward}, ${district}, ${province}`;
      const payload = {
        cartId: cart?.id,
        deliveryAddress,
        paymentMethod,
        discountCodes: discountCode ? [discountCode] : [],
        note,
        shippingFee,
        fullName,
        phoneNumber,
      };

      console.log("Checkout payload gửi lên backend:", payload);

      const res = await checkoutOrder(userInfo.id, payload); // 🟢 Dùng userInfo.id

      if (paymentMethod === "VNPAY" && res.paymentUrl) {
        // Redirect sang VNPay
        window.location.href = res.paymentUrl;
      } else {
        toast.success("Đặt hàng thành công!");
        navigate("/cam-on");
      }

      clearCart();
    } catch (err) {
      console.error("Checkout error:", err);
      const backendMessage =
        err.response?.data?.message || err.response?.data || err.message;
      toast.error(backendMessage || "Không thể đặt hàng. Vui lòng thử lại!");
    }
  };

  return (
    <div className="max-w-7xl mx-auto mt-34 grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
      {/* Breadcrumb */}
      <nav className="text-gray-600 text-sm">
        <ol className="flex space-x-2">
          <li>
            <Link to="/" className="hover:text-[#9c5136]">
              Trang chủ
            </Link>
          </li>
          <li>/</li>
          <li>Thanh toán</li>
        </ol>
      </nav>

      <h1 className="text-4xl font-bold pb-4 pt-4 text-center">Thanh toán</h1>

      {/* --- Cột trái --- */}
      <div className="md:col-span-2 space-y-6">
        {/* Thông tin giao hàng */}
        <div className="bg-white p-4 rounded-2xl shadow space-y-4">
          <h2 className="text-lg font-semibold">Thông tin giao hàng</h2>

          {/* Form */}
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Họ và tên"
              className="w-full border rounded-lg p-2"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />

            <input
              type="number"
              placeholder="Số điện thoại"
              className="w-full border rounded-lg p-2"
              required
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />

            <input
              type="text"
              placeholder="Số nhà, tên đường"
              className="w-full border rounded-lg p-2"
              required
              value={street}
              onChange={(e) => setStreet(e.target.value)}
            />

            {/* Dropdown Tỉnh */}
            <select
              className="w-full border rounded-lg p-2"
              required
              value={province}
              onChange={(e) => {
                setProvince(e.target.value);
                setDistrict("");
                setWard("");
              }}
            >
              <option value="">-- Chọn Tỉnh/Thành phố --</option>
              {locations.map((p) => (
                <option key={p.code} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>

            {/* Dropdown Quận */}
            <select
              className="w-full border rounded-lg p-2"
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value);
                setWard("");
              }}
              disabled={!province}
            >
              <option value="">-- Chọn Quận/Huyện --</option>
              {districts.map((d) => (
                <option key={d.code} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>

            {/* Dropdown Phường */}
            <select
              className="w-full border rounded-lg p-2"
              value={ward}
              onChange={(e) => setWard(e.target.value)}
              disabled={!district}
            >
              <option value="">-- Chọn Phường/Xã --</option>
              {wards.map((w) => (
                <option key={w.code} value={w.name}>
                  {w.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Phương thức giao hàng */}
        {tab === "delivery" && (
          <div className="bg-white p-4 rounded-2xl shadow">
            <h2 className="text-lg font-semibold mb-3">
              Phương thức giao hàng
            </h2>
            <div className="flex items-center justify-between border rounded-lg p-3">
              <label className="flex items-center gap-2">
                <input type="radio" defaultChecked name="shipping" />
                <span>Giao hàng tận nơi</span>
              </label>
              <span>{shippingFee.toLocaleString("vi-VN")}đ</span>
            </div>
          </div>
        )}

        {/* Phương thức thanh toán */}
        <div className="bg-white p-4 rounded-2xl shadow space-y-3">
          <h2 className="text-lg font-semibold">Phương thức thanh toán</h2>

          <label className="flex items-center gap-2 border rounded-lg p-3 cursor-pointer">
            <input
              type="radio"
              name="payment"
              value="COD"
              checked={paymentMethod === "COD"}
              onChange={() => setPaymentMethod("COD")}
            />
            Thanh toán khi giao hàng (COD)
          </label>

          <label className="flex items-center gap-2 border rounded-lg p-3 cursor-pointer">
            <input
              type="radio"
              name="payment"
              value="VNPAY"
              checked={paymentMethod === "VNPAY"}
              onChange={() => setPaymentMethod("VNPAY")}
            />
            Chuyển khoản qua ngân hàng
          </label>
        </div>

        {/* Ghi chú */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <textarea
            placeholder="Ghi chú đơn hàng"
            className="w-full border rounded-lg p-3"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
      </div>

      {/* --- Cột phải: Giỏ hàng --- */}
      <div className="space-y-6">
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-3">Giỏ hàng</h2>

          {cart &&
            cart.cartDetails.map((item) => {
              const price =
                item.productSize?.promotionalPrice ??
                item.product?.promotionalPrice ??
                0;
              return (
                <div key={item.id} className="mb-4 border-b pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p>{item.product?.productname}</p>
                      <p className="text-sm text-gray-500">
                        {item.productSize?.label || ""}
                      </p>
                    </div>
                    <p>
                      {(price * item.productQuantity).toLocaleString("vi-VN")}đ
                    </p>
                  </div>
                  <div className="text-sm text-gray-600">
                    SL: {item.productQuantity} × {price.toLocaleString("vi-VN")}
                    đ
                  </div>
                </div>
              );
            })}
        </div>

        {/* Mã khuyến mãi */}
        <div className="bg-white p-4 rounded-2xl shadow space-y-3">
          <h2 className="text-lg font-semibold">Mã khuyến mãi</h2>
          <div className="space-y-3">
            <div className="flex gap-2">
              <select
                className="flex-1 border rounded-lg p-2"
                value={discountCode}
                onChange={(e) => handleSelectDiscount(e.target.value)}
              >
                <option value="">-- Chọn mã giảm giá --</option>
                {availableDiscounts.map((discount) => (
                  <option key={discount.id} value={discount.code}>
                    {discount.code} (
                    {discount.value <= 100
                      ? `${discount.value}%`
                      : `${discount.value.toLocaleString("vi-VN")}đ`}
                    )
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Nhập mã khuyến mãi"
                className="flex-1 border rounded-lg p-2"
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
              />
              <button
                onClick={() => handleApplyDiscount()}
                className="bg-black text-white px-4 rounded-lg cursor-pointer hover:bg-gray-800 transition"
              >
                Áp dụng
              </button>
            </div>
            {discountValue > 0 && (
              <p className="text-green-600">
                Đã áp dụng mã {discountCode}: Giảm{" "}
                {discountValue <= 100
                  ? `${discountValue}%`
                  : `${discountValue.toLocaleString("vi-VN")}đ`}
              </p>
            )}
          </div>
        </div>

        {/* --- Tóm tắt đơn hàng --- */}
        <div className="bg-white p-4 rounded-2xl shadow space-y-2">
          <h2 className="text-lg font-semibold">Tóm tắt đơn hàng</h2>
          <div className="flex justify-between">
            <span>Tổng tiền hàng</span>
            <span>{cartTotal.toLocaleString("vi-VN")}đ</span>
          </div>
          <div className="flex justify-between">
            <span>Phí vận chuyển</span>
            <span>{shippingFee.toLocaleString("vi-VN")}đ</span>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between">
              <span>Giảm giá</span>
              <span>-{discountAmount.toLocaleString("vi-VN")}đ</span>
            </div>
          )}
          <div className="flex justify-between font-semibold text-lg">
            <span>Tổng thanh toán</span>
            <span>{total.toLocaleString("vi-VN")}đ</span>
          </div>
          <button
            onClick={handleCheckout}
            className="w-full bg-black text-white py-2 rounded-lg mt-3 cursor-pointer hover:bg-gray-800 transition"
          >
            Đặt hàng
          </button>
        </div>
      </div>
    </div>
  );
}
