import { useNavigate, useLocation } from "react-router-dom";
import { Codesandbox, FileText, List } from "lucide-react";

const menuItems = [
  { id: "generator", path: "/admin", label: "Certificate Generator", icon: FileText },
  { id: "list", path: "/admin/list", label: "Certificate List", icon: List },
  { id: "brands", path: "/admin/brands", label: "Brand List", icon: Codesandbox },
];

export function Sidebar({ onTabChange }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine active tab from current pathname
  const activeTab = menuItems.find((item) => item.path === location.pathname)?.id || "generator";

  const handleClick = (id, path) => {
    onTabChange?.(id);
    navigate(path);
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 h-screen flex flex-col border-r border-slate-700 sticky top-0">
      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-6">

       <div>
         <img
          src="/storage/assets/vst-logo.png"
          className="w-40 object-contain invert brightness-0 pt-4"
          alt="VST Logo"
        />
       </div>

        <div className="bg-gray-600 w-full h-px"></div>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id, item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
