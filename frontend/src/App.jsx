import { useState, useEffect } from "react";
import "./App.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    salary: "",
    phone: ""
  });

  const fetchEmployees = () => {
    fetch(`${API_BASE}/api/employees`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load employees");
        }
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          console.error("Unexpected response: expected array of employees");
          return;
        }
        setEmployees(data);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const isUpdate = editingId !== null;
      const response = await fetch(
        isUpdate
          ? `${API_BASE}/api/employees/${editingId}`
          : `${API_BASE}/api/employees`,
        {
          method: isUpdate ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || (isUpdate ? "Unable to update employee" : "Unable to add employee"));
      }

      alert(
        isUpdate
          ? "Employee updated successfully"
          : "Employee added successfully"
      );

      setEditingId(null);

      setForm({
        name: "",
        email: "",
        department: "",
        designation: "",
        salary: "",
        phone: ""
      });

      fetchEmployees();
    } catch (error) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const editEmployee = (emp) => {
    setEditingId(emp._id);

    setForm({
      name: emp.name,
      email: emp.email,
      department: emp.department,
      designation: emp.designation,
      salary: emp.salary,
      phone: emp.phone
    });
  };

  const cancelEdit = () => {
    setEditingId(null);

    setForm({
      name: "",
      email: "",
      department: "",
      designation: "",
      salary: "",
      phone: ""
    });
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm("Delete this employee?")) {
      return;
    }

    try {
      const res = await fetch(
        `${API_BASE}/api/employees/${id}`,
        { method: "DELETE" }
      );

      if (!res.ok) {
        throw new Error("Unable to delete employee");
      }

      // Clear editing state if we deleted the row being edited
      if (id === editingId) {
        setEditingId(null);

        setForm({
          name: "",
          email: "",
          department: "",
          designation: "",
          salary: "",
          phone: ""
        });
      }

      fetchEmployees();
      alert("Employee deleted successfully");
    } catch (error) {
      alert(error.message);
    }
  };

  return (

    <div>
      <h1>Employee Management System</h1>

      <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Employee Name"
          value={form.name}
          onChange={handleChange}
          required
          minLength={2}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />

        <input
          name="designation"
          placeholder="Designation"
          value={form.designation}
          onChange={handleChange}
          required
        />

        <input
          name="salary"
          type="number"
          min="1"
          max="1000000"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          type="tel"
         pattern="\+?[1-9][0-9]{1,14}"
          maxLength={20}
          title="Enter a valid phone number (E.164 format, e.g. +15551234567)"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

       <button type="submit" disabled={isLoading}>
          
          {editingId ? "Update Employee" : "Add Employee"}
        </button>
        {editingId && <button type="button" onClick={cancelEdit} style={{ marginLeft: "10px" }}>Cancel</button>}

      </form>

      <h2>Employee List</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Salary</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.designation}</td>
              <td>{emp.salary}</td>
              <td>{emp.phone}</td>
              <td>
                <button onClick={() => editEmployee(emp)}>
      Edit
    </button>
    <button onClick={() => deleteEmployee(emp._id)}>
      Delete
    </button>
  </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;