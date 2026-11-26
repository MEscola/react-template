import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section>
      <h1>404</h1>
      <p>Página não encontrada.</p>
      <Link to="/">Voltar para o início</Link>
    </section>
  );
}

export default NotFoundPage;