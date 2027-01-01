import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    designation: "",
    salary: "",
    phone: ""
  });

  const fetchEmployees = () => {
    fetch("http://localhost:5000/api/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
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

    try {
      const response = await fetch(
  editingId
    ? `http://localhost:5000/api/employees/${editingId}`
    : "http://localhost:5000/api/employees",
  {
    method: editingId ? "PUT" : "POST",
              headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      if (!response.ok) {
        throw new Error("Unable to add employee");
      }

      alert(
  editingId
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
  const deleteEmployee = async (id) => {
  if (!window.confirm("Delete this employee?")) {
    return;
  }

  try {
    const res = await fetch(
      `http://localhost:5000/api/employees/${id}`,
      { method: "DELETE" }
    );

    if (!res.ok) {
      throw new Error("Unable to delete employee");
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
          min="0"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          type="tel"
pattern="[0-9]{10}"
maxLength={10}
title="Enter a valid 10-digit phone number"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

       <button type="submit">
  
          {editingId ? "Update Employee" : "Add Employee"}
        </button>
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