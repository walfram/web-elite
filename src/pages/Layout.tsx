import {Link, Outlet} from "react-router";

export default function Layout() {
  return (
    <>
      <nav className="app-navigation" aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/planets">Planets</Link>
        <Link to="/map">Map</Link>
        <Link to="/ship">Outfitting</Link>
        <Link to="/trade">Trade</Link>
      </nav>
      <Outlet/>
    </>
  );
}
