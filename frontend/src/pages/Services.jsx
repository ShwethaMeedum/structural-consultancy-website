import { Link } from "react-router-dom";

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-28 pb-12 text-center bg-gradient-to-b from-blue-50 to-white">
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">Our Services</h2>
        <p className="text-slate-600 max-w-3xl mx-auto mt-4">
          From innovative structural systems to elegant architectural concepts, we deliver safe and efficient solutions.
        </p>
      </section>

      {/* Cards */}
      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 p-6">
            <div className="text-3xl">🏗️</div>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">Structural Design</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Steel, concrete, and composite structures designed for safety, economy, and code compliance.
            </p>
            <Link
              to="/services/structural"
              className="inline-block mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
            >
              Explore Structural
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 p-6">
            <div className="text-3xl">🏛️</div>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">Architectural Design</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Contextual, functional, and beautiful spaces with sustainable materials and efficient layouts.
            </p>
            <Link
              to="/services/architectural"
              className="inline-block mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
            >
              Explore Architectural
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 p-6">
            <div className="text-3xl">📐</div>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">Consultancy & QA</h3>
            <p className="mt-2 text-slate-600 text-sm">
              Peer reviews, value engineering, and on-site guidance to mitigate risk and ensure quality.
            </p>
            <a
              href="/contact"
              className="inline-block mt-4 px-4 py-2 rounded-lg bg-white text-blue-700 ring-1 ring-blue-200 hover:bg-blue-50 text-sm font-medium"
            >
              Request a Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
