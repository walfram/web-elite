import Planets from "@/features/galaxy/components/Planets.tsx";
import SeedForm from "@/features/galaxy/components/SeedForm.tsx";
import "@/pages/Layout.css";

export default function PlanetsPage() {
  return (
    <>
      <header className="seed-form">
        <SeedForm/>
      </header>

      <main className="layout-main">
        <Planets/>
      </main>
    </>
  );
}
