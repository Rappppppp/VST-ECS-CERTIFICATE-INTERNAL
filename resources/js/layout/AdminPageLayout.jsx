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
                {/* <Header /> */}
                <Outlet />
            </div>
        </div>
    );
}
