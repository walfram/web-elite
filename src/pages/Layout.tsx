import SeedForm from "../features/galaxy/components/SeedForm.tsx";
import {Outlet} from "react-router";

export default function Layout() {

  return (
    <>

      <header className="seed-form">
        <SeedForm/>
      </header>

      <main>
        <Outlet/>
      </main>

    </>
  );
}
