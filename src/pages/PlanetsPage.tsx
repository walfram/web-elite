import {Planets, SeedForm} from "@/features/index.ts";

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
