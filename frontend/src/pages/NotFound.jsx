import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="pt-24 pb-20 text-center">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-gray-600 mb-8">The page you are looking for does not exist.</p>
      <Link to="/" className="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
        Go Home
      </Link>
    </section>
  );
}
