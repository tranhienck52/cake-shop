// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-toastify";

// export default function VNPayReturn() {
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const checkPayment = async () => {
//       try {
//         // Lấy query string từ URL 
//         const queryString = window.location.search;

//         // Gọi API backend vnpay-return
//         const response = await axios.get(
//           `http://localhost:8080/order/vnpay-return${queryString}`
//         );

//         const data = response.data;

//         if (data.status === "success" && data.responseCode === "00") {
//           // ✅ Thanh toán thành công → điều hướng sang trang cảm ơn
//           toast.success("Đặt hàng thành công!");
//           navigate("/cam-on");
//         } else {
//           // ❌ Thanh toán thất bại
//           navigate("/loi-thanh-toan");
//         }
//       } catch (error) {
//         console.error("Lỗi khi kiểm tra thanh toán:", error);
//         navigate("/loi-thanh-toan", { replace: true });
//       } finally {
//         setLoading(false);
//       }
//     };

//     checkPayment();
//   }, [navigate]);

//   return <p className="mt-34">{loading ? "Đang xử lý thanh toán..." : "Hoàn tất xử lý"}</p>;
// }



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function VNPayReturn() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkPayment = async () => {
      try {
        const queryString = window.location.search;

        const response = await axios.get(
          `http://localhost:8080/order/vnpay-return${queryString}`
        );

        const data = response.data;
        const { status, responseCode, orderId } = data;

        // ✅ Check cả orderId và responseCode
        if (status === "success" && responseCode === "00" && orderId !== "N/A") {
          toast.success("Đặt hàng thành công!");
          navigate("/cam-on");
        } else {
          toast.error("Thanh toán thất bại hoặc không tìm thấy đơn hàng.");
          navigate("/loi-thanh-toan");
        }
      } catch (error) {
        console.error("Lỗi khi kiểm tra thanh toán:", error);
        toast.error("Có lỗi xảy ra khi xác nhận thanh toán.");
        navigate("/loi-thanh-toan", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    checkPayment();
  }, [navigate]);

  return <p className="mt-34">{loading ? "Đang xử lý thanh toán..." : "Hoàn tất xử lý"}</p>;
}