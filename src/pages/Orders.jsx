import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar";
import { useAuth } from "../context/AuthContext";

function Orders() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customer_id: "",
    employee_id: "",
    service_id: "",
  });

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [ord, cust, emp, serv] = await Promise.all([
        fetch("http://localhost:5002/api/orders", { headers }),
        fetch("http://localhost:5002/api/customers", { headers }),
        fetch("http://localhost:5002/api/employees", { headers }),
        fetch("http://localhost:5002/api/services", { headers }),
      ]);
      const [ordData, custData, empData, servData] = await Promise.all([
        ord.json(),
        cust.json(),
        emp.json(),
        serv.json(),
      ]);
      setOrders(ordData);
      setCustomers(custData);
      setEmployees(empData);
      setServices(servData);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5002/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      if (response.status === 201) {
        setShowForm(false);
        setFormData({ customer_id: "", employee_id: "", service_id: "" });
        fetchAll();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    await fetch(`http://localhost:5002/api/orders/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    fetchAll();
  };

  const getStatusColor = (status) => {
    if (status === "completed") return "#2a9d8f";
    if (status === "in_progress") return "#e9c46a";
    return "#e63946";
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "250px", flex: 1, padding: "30px", backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h1>📋 Orders</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{ backgroundColor: "#1a1a2e", color: "white", border: "none", padding: "10px 20px", borderRadius: "4px", cursor: "pointer" }}
          >
            + Add Order
          </button>
        </div>

        {showForm && (
          <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
            <h3>Add New Order</h3>
            <form onSubmit={handleSubmit}>
              <select value={formData.customer_id}
                onChange={(e) => setFormData({ ...formData, customer_id: e.target.value })}
                style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ddd" }}>
                <option value="">Select Customer</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>
                ))}
              </select>
              <select value={formData.employee_id}
                onChange={(e) => setFormData({ ...formData, employee_id: e.target.value })}
                style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ddd" }}>
                <option value="">Select Employee</option>
                {employees.map((e) => (
                  <option key={e.id} value={e.id}>{e.first_name} {e.last_name}</option>
                ))}
              </select>
              <select value={formData.service_id}
                onChange={(e) => setFormData({ ...formData, service_id: e.target.value })}
                style={{ padding: "8px", margin: "5px", borderRadius: "4px", border: "1px solid #ddd" }}>
                <option value="">Select Service</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>{s.name} - ${s.price}</option>
                ))}
              </select>
              <button type="submit"
                style={{ backgroundColor: "#1a1a2e", color: "white", border: "none", padding: "8px 20px", borderRadius: "4px", cursor: "pointer", margin: "5px" }}>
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
                <th style={{ padding: "12px" }}>Customer</th>
                <th style={{ padding: "12px" }}>Employee</th>
                <th style={{ padding: "12px" }}>Service</th>
                <th style={{ padding: "12px" }}>Price</th>
                <th style={{ padding: "12px" }}>Status</th>
                <th style={{ padding: "12px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px", textAlign: "center" }}>{order.id}</td>
                  <td style={{ padding: "12px" }}>{order.customer_first_name} {order.customer_last_name}</td>
                  <td style={{ padding: "12px" }}>{order.employee_first_name}</td>
                  <td style={{ padding: "12px" }}>{order.service_name}</td>
                  <td style={{ padding: "12px", textAlign: "center" }}>${order.service_price}</td>
                  <td style={{ padding: "12px", textAlign: "center" }}>
                    <span style={{ backgroundColor: getStatusColor(order.status), color: "white", padding: "4px 8px", borderRadius: "4px", fontSize: "12px" }}>
                      {order.status}
                    </span>
                  </td>
                  <td style={{ padding: "12px", textAlign: "center" }}>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                      style={{ padding: "4px", borderRadius: "4px", border: "1px solid #ddd" }}>
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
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

export default Orders;