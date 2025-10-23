// src/components/layout/Layout.tsx
import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import ListAltIcon from "@mui/icons-material/ListAlt";
import BarChartIcon from "@mui/icons-material/BarChart";

const Layout = () => {
  const location = useLocation();

  const navItems = [
    { to: "/", label: "ホーム", icon: <HomeIcon /> },
    { to: "/report", label: "入出金一覧", icon: <ListAltIcon /> },
    { to: "/chart", label: "月別グラフ", icon: <BarChartIcon /> },
  ];

  return (
    <div className="flex min-h-screen">
      {/* サイドバー */}
      <aside className="w-60 bg-gray-100 text-gray-700 flex flex-col">
        <h2 className="text-xl font-bold p-4 border-b border-gray-500">💹 家計簿</h2>
        <nav className="flex-1 p-4 space-y-1">
  {navItems.map((item) => (
    <Link
      key={item.to}
      to={item.to}
      className={`flex items-center gap-2 p-2 rounded 
        ${location.pathname === item.to ? "bg-gray-300" : "bg-gray-100 hover:bg-gray-200"} 
        text-gray-800`}
    >
      <span>{item.icon}</span>
      <span>{item.label}</span>
    </Link>
  ))}
</nav>
      </aside>

      {/* メインコンテンツ */}
      <main className="flex-1 bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
