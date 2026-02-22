import { BrowserRouter, Route, Routes } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import "./css/index.css";

import DefaultLayout from "./Layout";
import HomePage from "./pages/HomePage";
import ChiSiamoPage from "./pages/ChiSiamoPage";
import ProdottiPage from "./pages/ProdottiPage";
import InfoProdottoPage from "./pages/InfoProdottoPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route Component={DefaultLayout}>
          <Route index Component={HomePage} />
          <Route path="/chi-siamo" Component={ChiSiamoPage} />
          <Route path="/prodotti" Component={ProdottiPage} />
          <Route path="/prodotti/:id" Component={InfoProdottoPage} />
          <Route path="*" Component={NotFoundPage} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
