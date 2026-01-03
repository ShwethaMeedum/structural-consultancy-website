import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Hero from "../components/Hero";
import FuturisticArtwork from "../components/FuturisticArtwork";
import ProjectCard from "../components/ProjectCard";
import TeamCard from "../components/TeamCard";
import { fetchProjects, fetchTeam, fetchPackages } from "../api/api";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [team, setTeam] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loadingTeam, setLoadingTeam] = useState(true);
  const [teamError, setTeamError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const pRes = await fetchProjects();
        const projects = pRes.data || [];
        setFeatured(projects.filter((x) => x.featured));
      } catch (e) {
        // ignore
      }

      try {
        const tRes = await fetchTeam();
        setTeam(tRes.data || []);
        setLoadingTeam(false);
      } catch (e) {
        setTeamError("Failed to load team");
        setLoadingTeam(false);
      }

      try {
        const pkRes = await fetchPackages();
        setPackages(pkRes.data || []);
      } catch (e) {
        // no packages yet
      }
    }
    load();
  }, []);

  return (
    <div>
      <Hero />

      {/* Our Packages Section */}
      <section className="py-16 bg-linear-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Our Service Packages</h2>
              <p className="text-sm text-gray-600 mt-1">Choose a package that fits your project scope — clear deliverables, timely delivery.</p>
            </div>
            <a href="/contact" className="text-blue-600 font-medium hover:underline">Get a quote →</a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages && packages.length > 0 ? (() => {
              const grouped = {};
              packages.forEach(pkg => {
                const cat = pkg.category || 'Other';
                if (!grouped[cat]) grouped[cat] = [];
                grouped[cat].push(pkg);
              });
              
              const categoryOrder = ['Structural Design', 'Architectural Design', 'Quantity Surveying', 'Value Packages'];
              const sortedCats = categoryOrder.filter(c => grouped[c]).concat(Object.keys(grouped).filter(c => !categoryOrder.includes(c)));
              
              return sortedCats.flatMap((cat, catIdx) => 
                grouped[cat].map((pkg, pkgIdx) => (
                  <motion.div 
                    key={pkg._id || `${cat}-${pkgIdx}`}
                    initial={{ opacity: 0, y: 8 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ delay: 0.05 + catIdx * 0.1 + pkgIdx * 0.03 }} 
                    whileHover={{ scale: 1.03 }} 
                    className={`relative bg-white rounded-2xl shadow-lg p-6 border ${pkg.featured ? 'border-amber-200 ring-2 ring-amber-400' : 'border-blue-50'}`}
                  >
                    {pkg.featured && (
                      <div className="absolute -top-3 right-4 bg-amber-400 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">Most Popular</div>
                    )}
                    <div className="flex items-start justify-between mb-3">
                      <div className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">{cat}</div>
                      <div className="text-right">
                        {pkg.leadTime && <div className="text-xs text-gray-500">Lead time</div>}
                        <div className="text-sm font-medium text-slate-700">{pkg.leadTime || ''}</div>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{pkg.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{pkg.description}</p>

                    {pkg.bullets && pkg.bullets.length > 0 && (
                      <ul className="mt-3 text-sm text-gray-700 space-y-1">{pkg.bullets.map((b, i) => (<li key={i} className="flex items-start gap-2"><span className="text-green-500 shrink-0">✓</span><span>{b}</span></li>))}</ul>
                    )}

                    <div className="mt-6">
                      <a href={`/contact?package=${encodeURIComponent(pkg.title)}`} className="btn-primary px-4 py-2 rounded-lg text-sm">Request Quote</a>
                    </div>
                  </motion.div>
                ))
              );
            })() : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600 text-lg">Service packages are being prepared. Please check back soon or <a href="/contact" className="text-blue-600 font-semibold hover:underline">contact us</a> for details.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Work</h2>
            <a href="/projects" className="text-blue-600 font-medium hover:underline">
              See all projects →
            </a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(featured && featured.length > 0 ? featured : [
              {
                title: "High-Rise Concrete",
                image: "https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&w=1200&q=80",
                _id: null,
              },
              {
                title: "Steel Bridge Rehab",
                image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80",
                _id: null,
              },
              {
                title: "Office Complex",
                image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
                _id: null,
              },
            ]).map((p) => (
              <ProjectCard
                key={p._id || p.title}
                title={p.title}
                img={p.image}
                href={p._id ? `/projects/${p._id}` : '/projects'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Team section with dark text */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Our Team</h2>
            <p className="mt-4 text-xl text-gray-600">Meet the experts behind our success</p>
            <a 
              href="/team" 
              className="mt-6 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
            >
              Meet the team →
            </a>
          </div>

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {loadingTeam && <p className="text-gray-600 text-center col-span-3 py-12">Loading team members...</p>}
            {teamError && <p className="text-red-600 text-center col-span-3 py-12">Error loading team: {teamError}</p>}
            {!loadingTeam && !teamError && team.length === 0 && (
              <p className="text-gray-600 text-center col-span-3 py-12">No team members found.</p>
            )}
            {!loadingTeam && !teamError && team.map((m) => (
              <div key={m._id || m.name} className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl">
                <div className="p-6">
                  <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-100">
                    <img 
                      src={m.image || '/default-avatar.png'} 
                      alt={m.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = '/default-avatar.png';
                      }}
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 text-center mb-1">{m.name}</h3>
                  <p className="text-blue-600 font-medium text-center mb-4">{m.role}</p>
                  <p className="text-gray-700 text-center">{m.bio || 'Professional team member'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

