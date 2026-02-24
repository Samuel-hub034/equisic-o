import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Apiexe1 from "./Components/Apiexe1";
import ConsultaEndereco from "./Components/consultaEndereco";
import MonitorCombustivel from "./Components/Apiexe2";
import GestaoProdutos from "./Components/GestaoProdutos";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Apiexe1 />
    <ConsultaEndereco />
    <MonitorCombustivel />
    <GestaoProdutos />
  </StrictMode>,
);
