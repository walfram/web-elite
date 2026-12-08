import {createBrowserRouter} from "react-router";
import Layout from "../pages/Layout.tsx";
import Planets from "../features/galaxy/components/Planets.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      {
        index: true,
        element: <Planets/>
      }
    ]
  }
]);
