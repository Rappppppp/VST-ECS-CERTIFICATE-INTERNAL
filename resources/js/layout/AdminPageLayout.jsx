import { useState } from "react";

import { Outlet, useLocation } from "react-router-dom";
import { Header } from "../components/admin/Header";
import { Sidebar } from "../components/admin/Sidebar";

export default function AdminPageLayout() {
const [activeTab, setActiveTab] = useState("generator");

    return (
        <div className="flex h-screen bg-slate-50">
            <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="min-h-screen bg-blue-50 overflow-y-auto">
                    <div className="max-w-7xl mx-auto px-6 py-8">
                        {/* <Header /> */}
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    );
}
