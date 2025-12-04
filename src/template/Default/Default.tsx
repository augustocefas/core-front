import { Outlet } from "react-router";

const Default = () => {
  return (
    <>
      <h1>Default Template</h1>
      <p>This is the default template layout.</p>
      <Outlet />
    </>
  );
};
export default Default;
