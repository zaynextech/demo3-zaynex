import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import PagesDirectory from "../pages/PagesDirectory";
import PodcastPage from "../pages/PodcastPage";
import BlogPage from "../pages/BlogPage";
import ShopPage from "../pages/ShopPage";


const AppRoutes = () => {
  return (
    <Routes>

      <Route element={<MainLayout />}>

        <Route path="/" element={<Home />} />

        <Route path="/pages" element={<PagesDirectory />} />

        <Route path="/podcast" element={<PodcastPage />} />

        <Route path="/blog" element={<BlogPage />} />


        <Route path="/shop" element={<ShopPage />} /> 

        <Route path="/about" element={<About />} />

      </Route>

    </Routes>
  );
};

export default AppRoutes;