// // Tạo instance axios

// import api from "./axios";

// // 🚀 Dán token Postman trực tiếp ở đây
// const API_URL = "/product";
// // Lấy tất cả sản phẩm với phân trang
// export const getAllProducts = async (page = 0, size = 6, sort = null) => {
//   const params = { page, size };
//   if (sort && sort.includes(",")) {
//     params.sort = sort;
//   }
//   const res = await api.get("/product", { params });
//   return res.data;
// };
// export const getProductsByPage = async (page = 0, size = 6, slug = null) => {
//   try {
//     let url;

//     if (!slug || slug === "tat-ca-san-pham") {
//       // Gọi API tất cả sản phẩm
//       url = `${API_URL}?page=${page}&size=${size}`;
//     } else {
//       // Gọi API theo category
//       url = `${API_URL}/category/${slug}?page=${page}&size=${size}`;
//     }

//     console.log("Gọi API:", url);
//     const response = await api.get(url);
//     return response.data;
//   } catch (error) {
//     console.error("Lỗi khi gọi getProductsByPage:", error);
//     throw error;
//   }
// };

// export const getProducts = async (page = 0, size = 6, category = "all") => {
//   try {
//     const params = { page, size };

//     if (category && category !== "all") {
//       params.category = category;
//     } else {
//       params.category = "all";
//     }

//     const response = await api.get(API_URL, { params });
//     return response.data; // trả về Page<ProductDTO>
//   } catch (error) {
//     console.error("Lỗi khi fetch products:", error);
//     throw error;
//   }
// };

// export const getProductById = async (id) => {
//   try {
//     const response = await api.get(`${API_URL}/${id}`);
//     return response.data;
//   } catch (error) {
//     console.error("Error fetching product by ID:", error);
//     throw error;
//   }
// };

// export const createProduct = async (formData) => {
//   const res = await api.post("/product", formData, {
//     headers: { "Content-Type": "multipart/form-data" },
//   });
//   return res.data;
// };

// export const updateProduct = async (id, formData) => {
//   const res = await api.put(`/product/${id}`, formData, {
//     headers: { "Content-Type": "multipart/form-data" },
//   });
//   return res.data;
// };

// export const deleteProduct = async (id) => {
//   const res = await api.delete(`/product/${id}`);
//   return res.data;
// };


// có chỉnh sửa copy cả file
import api from "./axios";

const API_URL = "/product";

export const getProductsByPage = async (page = 0, size = 6, slug = null, sortOption = null) => {
  try {
    let url;
    const params = { page, size };

    if (sortOption === "Tên: Từ A-Z") {
      url = `${API_URL}/atoz`;
    } else if (sortOption === "Tên: Từ Z-A") {
      url = `${API_URL}/ztoa`;
    } else if (sortOption === "Giá: Thấp đến Cao") {
      url = `${API_URL}/pricelowtohigh`;
    } else if (sortOption === "Giá: Cao đến Thấp") {
      url = `${API_URL}/pricehightolow`;
    } else if (!slug || slug === "tat-ca-san-pham") {
      url = `${API_URL}`;
    } else {
      url = `${API_URL}/category/${slug}`;
    }

    console.log("Gọi API:", url, params);
    const response = await api.get(url, { params });
    const data = response.data;

    // Kiểm tra response
    if (!data || !data.content) {
      throw new Error("Dữ liệu API không đúng định dạng: thiếu content");
    }

    return {
      content: data.content || [],
      totalPages: data.totalPages || 1,
    };
  } catch (error) {
    console.error("Lỗi khi gọi getProductsByPage:", error.message, error.response?.data);
    throw error;
  }
};

export const getAllProducts = async (page = 0, size = 6, sort = null) => {
  const params = { page, size };
  if (sort && sort.includes(",")) {
    params.sort = sort;
  }
  const res = await api.get("/product", { params });
  return res.data;
};

export const getProductById = async (id) => {
  try {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    throw error;
  }
};

export const createProduct = async (formData) => {
  const res = await api.post("/product", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const updateProduct = async (id, formData) => {
  const res = await api.put(`/product/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const deleteProduct = async (id) => {
  const res = await api.delete(`/product/${id}`);
  return res.data;
};