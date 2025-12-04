import { Container } from "@/components/ui/Container";

const CONFIG_ROUTE = {
  element: <Container />,
  path: "config",
  children: [
    {
      index: true,
      element: <div>config</div>,
    },
    {
      path: "tpd",
      element: <div>TPD Module</div>,
    },
  ],
};

export default CONFIG_ROUTE;
