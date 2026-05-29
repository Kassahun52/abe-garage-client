import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [stats, setStats] = useState({
    employees: 0,
    customers: 0,
    orders: 0,
    services: 0,
  });

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const headers = { Authorization: `Bearer ${token}` };

      const [emp, cust, ord, serv] = await Promise.all([
        fetch("http://localhost:5002/api/employees", { headers }),
        fetch("http://localhost:5002/api/customers", { headers }),
        fetch("http://localhost:5002/api/orders", { headers }),
        fetch("http://localhost:5002/api/services", { headers }),
      ]);

      const [empData, custData, ordData, servData] = await Promise.all([
        emp.json(),
        cust.json(),
        ord.json(),
        serv.json(),
      ]);

      setStats({
        employees: empData.length,
        customers: custData.length,
        orders: ordData.length,
        services: servData.length,
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "250px", flex: 1, padding: "30px", backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
        <h1 style={{ marginBottom: "10px" }}>Welcome, {user?.first_name}! 👋</h1>
        <p style={{ color: "#666", marginBottom: "30px" }}>Abe Garage Management System</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
          <div style={{ backgroundColor: "#e63946", color: "white", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
            <h2>{stats.employees}</h2>
            <p>👨‍💼 Employees</p>
          </div>
          <div style={{ backgroundColor: "#457b9d", color: "white", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
            <h2>{stats.customers}</h2>
            <p>👥 Customers</p>
          </div>
          <div style={{ backgroundColor: "#2a9d8f", color: "white", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
            <h2>{stats.orders}</h2>
            <p>📋 Orders</p>
          </div>
          <div style={{ backgroundColor: "#e9c46a", color: "white", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
            <h2>{stats.services}</h2>
            <p>🔧 Services</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;