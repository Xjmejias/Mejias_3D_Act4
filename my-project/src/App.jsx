import { Routes, Route } from "react-router-dom";
import Navigation from "./Navigation";
import HomePage from "./HomePage";
import PriceChecker from "./PriceChecker";
import ApiPractice from "./ApiPractice";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigation />} >
        <Route index element={<HomePage />} />
        <Route path="price-checker" element={<PriceChecker />} />
        <Route path="api-practice" element={<ApiPractice />} />
      </Route>
    </Routes>
  );
}

export default App;
