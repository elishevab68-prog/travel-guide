import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Sites from "./pages/Sites";
import SiteDetails from "./pages/SiteDetails";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="sites" element={<Sites />} />
        <Route path="sites/:id" element={<SiteDetails />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}