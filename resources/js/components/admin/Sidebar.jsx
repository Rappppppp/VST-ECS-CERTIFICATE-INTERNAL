import { useNavigate } from "react-router-dom";
import { FileText, List, LogOut } from "lucide-react";

const menuItems = [
  {
    id: "generator",
    path: "/admin",
    label: "Certificate Generator",
    icon: FileText,
  },
  {
    id: "list",
    path: "/admin/list",
    label: "Certificate List",
    icon: List,
  },
];

export function Sidebar({ activeTab = "generator", onTabChange }) {
  const navigate = useNavigate();

  const handleClick = (id, path) => {
    onTabChange?.(id);    // Update active tab state in layout
    navigate(path);       // Navigate to route
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 h-screen flex flex-col border-r border-slate-700 sticky top-0">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">
            MC
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg">Marcom</span>
            <span className="text-xs text-slate-400">Certificate Editor</span>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleClick(item.id, item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700 space-y-3">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-all">
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </button>
        <div className="text-xs text-slate-500 px-2">
          <p>v1.0.0</p>
          <p>© 2025 Marcom</p>
        </div>
      </div>
    </aside>
  );
}
