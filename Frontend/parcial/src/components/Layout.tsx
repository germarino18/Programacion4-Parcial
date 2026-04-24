import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Package, Tags, FlaskConical } from "lucide-react";

interface Props {
  children: ReactNode;
}

export const Layout = ({ children }: Props) => {
  const location = useLocation();

  const links = [
    { path: "/productos", name: "Productos", icon: <Package size={20} /> },
    { path: "/categorias", name: "Categorías", icon: <Tags size={20} /> },
    { path: "/ingredientes", name: "Ingredientes", icon: <FlaskConical size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950/50 backdrop-blur-xl border-r border-slate-800 p-6 flex flex-col gap-8 shadow-2xl relative z-10">
        <div className="flex items-center gap-3 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
          <Package className="text-blue-400" />
          FoodStore
        </div>
        
        <nav className="flex flex-col gap-2">
          {links.map((link) => {
            const isActive = location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)] translate-x-1"
                    : "hover:bg-slate-800/50 text-slate-400 hover:text-slate-200 border border-transparent hover:translate-x-1"
                }`}
              >
                {link.icon}
                <span className="font-medium">{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto relative">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
