import {createBrowserRouter} from "react-router";
import Home from "@/pages/Home.tsx";
import Layout from "@/pages/Layout.tsx";
import Map from "@/pages/Map.tsx";
import PlanetsPage from "@/pages/PlanetsPage.tsx";
import ShipOutfitting from "@/pages/ShipOutfitting.tsx";
import Trade from "@/pages/Trade.tsx";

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
        element: <ShipOutfitting/>
      },
      {
        path: "trade",
        element: <Trade/>
      },
      {
        path: "map",
        element: <Map/>
      }
    ]
  }
]);
