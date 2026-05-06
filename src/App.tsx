import { useState } from "react";
import "./App.css";
import Navbar from "./component/Navbar";
import AboutUsPage from "./pages/AboutUsPage";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import HocksUsPage from "./pages/HocksUsPage";

function App() {
  const [page, setpage] = useState<"home" | "product" | "about" |"useEffect">("home");
  return (
    <div className="container mx-auto">
      <h1
        className="text-2xl text-center my-10 bg-white text-black
      font-bold w-fit mx-auto p-2 rounded-md"
      >
        Component Lifecycle (Class Component)
      </h1>
      <Navbar setpage={setpage} />
      {page === "home" && <HomePage />}
      {page === "product" && <ProductPage />}
      {page === "about" && <AboutUsPage />}
       {page === "useEffect" && <HocksUsPage />}
    </div>
  );
}

export default App;
