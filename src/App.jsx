import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import CartDrawer from "./components/cart/CartDrawer";

import Catalog from "./pages/Catalog";
import ProductDetail from "./pages/ProductDetail";
import WhatsAppButton from "./components/ui/WhatsAppButton";
import Trends from "./pages/Trends";
import OrderNotification from "./components/ui/OrderNotification";
import AdminPanel from "./components/AdminPanel/AdminPanel";

function App() {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="bg-[#0D0D0E] min-h-screen flex-1 flex flex-col md:ml-[260px]">
        {/* SIDEBAR */}
        <Sidebar
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />

        <div className="flex-1 flex flex-col">

          <Navbar
            search={search}
            setSearch={setSearch}
            onOpenSidebar={() => setIsOpen(true)}
          />

          <Routes>
            <Route path="/" element={<Catalog search={search} />} />
            <Route path="/tendencias" element={<Trends search={search} />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/admin" element={<AdminPanel />} />

          </Routes>

          <WhatsAppButton />
        </div>

        <CartDrawer />
        <OrderNotification />

      </div>

    </BrowserRouter>
  );
}

export default App;