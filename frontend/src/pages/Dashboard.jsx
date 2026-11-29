
import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
    const [stats, setStats] = useState({
        children: 0,
        classes: 0,
        teachers: 0,
        present: 0,
        absent: 0
    });

    useEffect(() => {
        fetchDashboardData();
    }, []);

    async function fetchDashboardData() {
        try {
            const [childrenRes, classesRes, teachersRes, attendanceRes] =
                await Promise.all([
                    api.get("/children"),
                    api.get("/classes"),
                    api.get("/teachers"),
                    api.get("/attendance")
                ]);

            const today = new Date();
            const todayString = [
                today.getFullYear(),
                String(today.getMonth() + 1).padStart(2, "0"),
                String(today.getDate()).padStart(2, "0")
            ].join("-");

            const todayRecords = attendanceRes.data.filter(
                (record) => record.attendance_date === todayString
            );

            setStats({
                children: childrenRes.data.length,
                classes: classesRes.data.length,
                teachers: teachersRes.data.length,
                present: todayRecords.filter(
                    (record) => record.status === "Present"
                ).length,
                absent: todayRecords.filter(
                    (record) => record.status === "Absent"
                ).length
            });
        } catch (error) {
            console.error("Dashboard error:", error);
        }
    }

    const cards = [
        { title: "Total Children", value: stats.children, icon: "👧", color: "green" },
        { title: "Total Classes", value: stats.classes, icon: "🏫", color: "blue" },
        { title: "Total Teachers", value: stats.teachers, icon: "👩‍🏫", color: "orange" },
        { title: "Present Today", value: stats.present, icon: "✓", color: "purple" }
    ];

    return (
        <div className="dashboard">
            <div className="welcome-section">
                <div>
                    <p className="eyebrow">KITA MANAGEMENT SYSTEM</p>
                    <h1>Welcome to MiniHort 🌿</h1>
                    <p>Manage your childcare activities in one place.</p>
                </div>

                <div className="today-date">
                    {new Date().toLocaleDateString("en-GB", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    })}
                </div>
            </div>

            <h2 className="section-title">Overview</h2>

            <div className="stats-grid">
                {cards.map((card) => (
                    <div className={`stat-card ${card.color}`} key={card.title}>
                        <div className="stat-icon">{card.icon}</div>
                        <div>
                            <p>{card.title}</p>
                            <h2>{card.value}</h2>
                        </div>
                    </div>
                ))}
            </div>

            <div className="attendance-summary">
                <h2>Today's Attendance</h2>

                <div className="attendance-numbers">
                    <div>
                        <span className="present-dot"></span>
                        <strong>{stats.present}</strong>
                        <p>Present</p>
                    </div>

                    <div>
                        <span className="absent-dot"></span>
                        <strong>{stats.absent}</strong>
                        <p>Absent</p>
                    </div>
                </div>

                <p className="dashboard-note">
                    Attendance summary is based on records saved for today.
                </p>
            </div>
        </div>
    );
}

export default Dashboard;
