import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DomainPage from "./pages/DomainPage";
import ClusterPage from "./pages/ClusterPage";
import DecisionPage from "./pages/DecisionPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/p/:slug" element={<DecisionPage />} />
        <Route path="/:domainSlug" element={<DomainPage />} />
        <Route path="/:domainSlug/:familySlug" element={<ClusterPage />} />
        <Route path="/:domainSlug/:familySlug/:slug" element={<DecisionPage />} />
      </Routes>
    </BrowserRouter>
  );
}