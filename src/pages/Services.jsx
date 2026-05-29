import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar";
import { useAuth } from "../context/AuthContext";

function Services() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
  });

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await fetch("http://localhost:5002/api/services", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setServices(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5002/api/services", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      if (response.status === 201) {
        setShowForm(false);
        setFormData({ name: "", description: "", price: "" });
        fetchServices();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await fetch(`http://localhost:5002/api/services/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchServices();
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "250px", flex: 1, padding: "30px", backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h1>🔧 Services</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{ backgroundColor: "#2a9d8f", color: "white", border: "none", padding: "10px 20px", borderRadius: "4px", cursor: "pointer" }}
          >
            + Add Service
          </button>
        </div>

        {showForm && (
          <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
            <h3>Add New Service</h3>
            <form onSubmit={handleSubmit}>
              <input placeholder="Service Name" value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ddd" }} />
              <input placeholder="Description" value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ddd" }} />
              <input placeholder="Price" type="number" value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ddd" }} />
              <button type="submit"
                style={{ backgroundColor: "#2a9d8f", color: "white", border: "none", padding: "8px 20px", borderRadius: "4px", cursor: "pointer", margin: "5px" }}>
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
                <th style={{ padding: "12px" }}>Description</th>
                <th style={{ padding: "12px" }}>Price</th>
                <th style={{ padding: "12px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((serv) => (
                <tr key={serv.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px", textAlign: "center" }}>{serv.id}</td>
                  <td style={{ padding: "12px" }}>{serv.name}</td>
                  <td style={{ padding: "12px" }}>{serv.description}</td>
                  <td style={{ padding: "12px", textAlign: "center" }}>${serv.price}</td>
                  <td style={{ padding: "12px", textAlign: "center" }}>
                    <button
                      onClick={() => handleDelete(serv.id)}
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

export default Services;