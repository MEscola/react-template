import { Link, Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <header>
        <nav aria-label="Navegação principal">
          <Link to="/">Início</Link>
          <Link to="/sobre">Sobre</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>React Template</p>
      </footer>
    </>
  );
}

export default MainLayout;