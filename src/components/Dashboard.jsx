"use client";

import { useRef, useEffect } from 'react';
import Chart from 'chart.js/auto';
import { mockOrders, mockOrderDetails, mockProducts } from '../mock/data.js';

function Dashboard() {
  const revenueChartRef = useRef(null);
  const statusChartRef = useRef(null);
  const salesChartRef = useRef(null);

  let revenueData = [];
  let statusData = [];
  let salesData = [];
  let totalOrders = 0;
  let totalRevenue = 0;
  let totalProducts = 0;

  try {
    // === Doanh thu theo tháng ===
    const monthlyRevenue = mockOrders.reduce((acc, order) => {
      const date = new Date(order.ngay_dat); // giả sử có field "ngay_dat"
      const monthKey = `${date.getMonth() + 1}/${date.getFullYear()}`;
      acc[monthKey] = (acc[monthKey] || 0) + order.tong_tien;
      return acc;
    }, {});
    revenueData = Object.entries(monthlyRevenue).map(([label, value]) => ({
      label,
      value,
    }));

    // === Trạng thái đơn hàng (pending, completed, cancelled) ===
    statusData = [
      {
        id: 'pending',
        label: 'Chờ xử lý',
        value: mockOrders.filter(o => o.trang_thai === 'pending').length,
      },
      {
        id: 'completed',
        label: 'Hoàn thành',
        value: mockOrders.filter(o => o.trang_thai === 'completed').length,
      },
      {
        id: 'cancelled',
        label: 'Đã hủy',
        value: mockOrders.filter(o => o.trang_thai === 'cancelled').length,
      },
    ];

    // === Số lượng sản phẩm bán ra ===
    const productSales = mockOrderDetails.reduce((acc, detail) => {
      const product = mockProducts.find(p => p.id === detail.san_pham_id);
      if (product) {
        acc[product.ten_san_pham] =
          (acc[product.ten_san_pham] || 0) + detail.so_luong;
      }
      return acc;
    }, {});
    salesData = Object.entries(productSales).map(([name, value]) => ({
      label: name,
      value,
    }));

    // === Tổng quan ===
    totalOrders = mockOrders.length;
    totalRevenue = mockOrders.reduce((sum, o) => sum + o.tong_tien, 0);
    totalProducts = mockOrderDetails.reduce((sum, d) => sum + d.so_luong, 0);
  } catch (error) {
    console.error('Lỗi dữ liệu mock:', error);
  }

  // Hàm chung tạo chart
  const createChart = (ref, config) => {
    if (ref.current) {
      if (ref.current.chart) ref.current.chart.destroy();
      const ctx = ref.current.getContext('2d');
      ref.current.chart = new Chart(ctx, config);
    }
  };

  // Doanh thu theo tháng
  useEffect(() => {
    createChart(revenueChartRef, {
      type: 'bar',
      data: {
        labels: revenueData.map(d => d.label),
        datasets: [
          {
            label: 'Doanh thu theo tháng (VNĐ)',
            data: revenueData.map(d => d.value),
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true } },
      },
    });
    return () => {
      if (revenueChartRef.current?.chart)
        revenueChartRef.current.chart.destroy();
    };
  }, [revenueData]);

  // Trạng thái đơn hàng
  useEffect(() => {
    createChart(statusChartRef, {
      type: 'pie',
      data: {
        labels: statusData.map(d => d.label),
        datasets: [
          {
            data: statusData.map(d => d.value),
            backgroundColor: [
              'rgba(255, 206, 86, 0.6)', // pending
              'rgba(75, 192, 192, 0.6)', // completed
              'rgba(255, 99, 132, 0.6)', // cancelled
            ],
            borderColor: [
              'rgba(255, 206, 86, 1)',
              'rgba(75, 192, 192, 1)',
              'rgba(255, 99, 132, 1)',
            ],
            borderWidth: 1,
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    });
    return () => {
      if (statusChartRef.current?.chart)
        statusChartRef.current.chart.destroy();
    };
  }, [statusData]);

  // Số lượng sản phẩm bán ra
  useEffect(() => {
    createChart(salesChartRef, {
      type: 'bar',
      data: {
        labels: salesData.map(d => d.label),
        datasets: [
          {
            label: 'Số lượng',
            data: salesData.map(d => d.value),
            backgroundColor: 'rgba(153, 102, 255, 0.6)',
            borderColor: 'rgba(153, 102, 255, 1)',
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true },
          x: { ticks: { autoSkip: false, maxRotation: 45, minRotation: 45 } },
        },
      },
    });
    return () => {
      if (salesChartRef.current?.chart) salesChartRef.current.chart.destroy();
    };
  }, [salesData]);

  return (
    <div className="p-4 ml-20 mr-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-blue-100 p-4 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-blue-800">Tổng đơn hàng</h2>
          <p className="text-2xl font-bold text-blue-900">{totalOrders}</p>
        </div>
        <div className="bg-green-100 p-4 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-green-800">Doanh thu</h2>
          <p className="text-2xl font-bold text-green-900">
            {totalRevenue.toLocaleString('vi-VN')} VNĐ
          </p>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-yellow-800">
            Sản phẩm bán ra
          </h2>
          <p className="text-2xl font-bold text-yellow-900">{totalProducts}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow-md h-96">
          <h2 className="text-xl font-semibold mb-2 text-gray-700">
            Doanh thu theo tháng
          </h2>
          <canvas ref={revenueChartRef} className="w-full h-[80%]"></canvas>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md h-96">
          <h2 className="text-xl font-semibold mb-2 text-gray-700">
            Trạng thái đơn hàng
          </h2>
          <canvas ref={statusChartRef} className="w-full h-[80%]"></canvas>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md h-96">
          <h2 className="text-xl font-semibold mb-2 text-gray-700">
            Số lượng sản phẩm bán ra
          </h2>
          <canvas ref={salesChartRef} className="w-full h-[80%]"></canvas>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
