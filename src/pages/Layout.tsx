import SeedForm from "@/features/galaxy/components/SeedForm.tsx";
import {Outlet} from "react-router";
import "@/pages/Layout.css";

export default function Layout() {

  return (
    <>

      <header className="seed-form">
        <SeedForm/>
      </header>

      <main className="layout-main">
        <Outlet/>
      </main>

    </>
  );
}
