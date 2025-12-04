import { Container } from "@/components/ui/Container";
import { TipoDominioPage } from "./pages/tipodominio";

const TIPODOMINIO_ROUTE = {
  element: <Container />,
  path: "TipoDominio",
  children: [
    {
      index: true,
      element: <TipoDominioPage />,
    },
    {
      path: "tpd",
      element: <div>TPD Module</div>,
    },
  ],
};

export default TIPODOMINIO_ROUTE;
