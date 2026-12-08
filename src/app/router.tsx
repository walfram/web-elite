import {createBrowserRouter} from "react-router";
import Home from "@/pages/Home.tsx";
import Layout from "@/pages/Layout.tsx";
import Map from "@/pages/Map.tsx";
import PlanetsPage from "@/pages/PlanetsPage.tsx";
import Ship from "@/pages/Ship.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      {
        index: true,
        element: <Home/>
      },
      {
        path: "planets",
        element: <PlanetsPage/>
      },
      {
        path: "ship",
        element: <Ship/>
      },
      {
        path: "map",
        element: <Map/>
      }
    ]
  }
]);
