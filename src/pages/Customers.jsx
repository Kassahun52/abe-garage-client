import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar";
import { useAuth } from "../context/AuthContext";

function Customers() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await fetch("http://localhost:5002/api/customers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setCustomers(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5002/api/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      if (response.status === 201) {
        setShowForm(false);
        setFormData({ first_name: "", last_name: "", email: "", phone: "" });
        fetchCustomers();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await fetch(`http://localhost:5002/api/customers/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCustomers();
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "250px", flex: 1, padding: "30px", backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h1>👥 Customers</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{ backgroundColor: "#457b9d", color: "white", border: "none", padding: "10px 20px", borderRadius: "4px", cursor: "pointer" }}
          >
            + Add Customer
          </button>
        </div>

        {showForm && (
          <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
            <h3>Add New Customer</h3>
            <form onSubmit={handleSubmit}>
              <input placeholder="First Name" value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ddd" }} />
              <input placeholder="Last Name" value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ddd" }} />
              <input placeholder="Email" type="email" value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ddd" }} />
              <input placeholder="Phone" value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ddd" }} />
              <button type="submit"
                style={{ backgroundColor: "#457b9d", color: "white", border: "none", padding: "8px 20px", borderRadius: "4px", cursor: "pointer", margin: "5px" }}>
                Save
              </button>
            </form>
          </div>
        )}

        <div style={{ backgroundColor: "white", borderRadius: "8px", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#1a1a2e", color: "white" }}>
                <th style={{ padding: "12px" }}>ID</th>
                <th style={{ padding: "12px" }}>Name</th>
                <th style={{ padding: "12px" }}>Email</th>
                <th style={{ padding: "12px" }}>Phone</th>
                <th style={{ padding: "12px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((cust) => (
                <tr key={cust.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px", textAlign: "center" }}>{cust.id}</td>
                  <td style={{ padding: "12px" }}>{cust.first_name} {cust.last_name}</td>
                  <td style={{ padding: "12px" }}>{cust.email}</td>
                  <td style={{ padding: "12px" }}>{cust.phone}</td>
                  <td style={{ padding: "12px", textAlign: "center" }}>
                    <button
                      onClick={() => handleDelete(cust.id)}
                      style={{ backgroundColor: "#e63946", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Customers;