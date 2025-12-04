import { Error } from "@/components/ui/Error";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Default from "@/template/Default";

import DEV_ROUTE from "@/modulos/Dev/routes";
import CONFIG_ROUTE from "@/modulos/Config/routes";
import TIPODOMINIO_ROUTE from "@/modulos/TipoDominio/routes";

const getSelectedTemplate = () => {
  return <Default />;
};

const route = createBrowserRouter([
  {
    element: getSelectedTemplate(),
    errorElement: <Error />,
    children: [
      { path: "*", element: <div>Not Found</div> },
      DEV_ROUTE,
      TIPODOMINIO_ROUTE,
      CONFIG_ROUTE,
    ],
  },
]);

const Routes = () => {
  return <RouterProvider router={route} />;
};

export default Routes;
