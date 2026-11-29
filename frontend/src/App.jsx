
import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import Children from "./pages/Children";
import Classes from "./pages/Classes";
import Teachers from "./pages/Teachers";
import Attendance from "./pages/Attendance";

function App() {
    const [page, setPage] = useState("dashboard");

    const menuItems = [
        { id: "dashboard", label: "Dashboard", icon: "▦" },
        { id: "children", label: "Children", icon: "👧" },
        { id: "classes", label: "Classes", icon: "🏫" },
        { id: "teachers", label: "Teachers", icon: "👩‍🏫" },
        { id: "attendance", label: "Attendance", icon: "📅" }
    ];

    function renderPage() {
        switch (page) {
            case "children":
                return <Children />;
            case "classes":
                return <Classes />;
            case "teachers":
                return <Teachers />;
            case "attendance":
                return <Attendance />;
            default:
                return <Dashboard />;
        }
    }

    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">🌿</div>
                    <div>
                        <h2>MiniHort</h2>
                        <p>Kita Management</p>
                    </div>
                </div>

                <p className="menu-heading">MAIN MENU</p>

                <nav className="sidebar-menu">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            className={`nav-item ${
                                page === item.id ? "active" : ""
                            }`}
                            onClick={() => setPage(item.id)}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <span>🌱</span>
                    <p>Growing together,<br />every day.</p>
                </div>
            </aside>

            <main className="main-content">
                {renderPage()}
            </main>
        </div>
    );
}

export default App;
