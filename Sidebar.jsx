import { useState } from "react";

function Sidebar({ addFleet }) {
  const [regNo, setRegNo] = useState("");
  const [category, setCategory] = useState("");
  const [driver, setDriver] = useState("");
  const [status, setStatus] = useState("Available");

  const handleSubmit = () => {
    if (!regNo || !category || !driver) {
      alert("All fields are required");
      return;
    }

    addFleet({
      id: Date.now(),
      regNo,
      category,
      driver,
      status,
    });

    setRegNo("");
    setCategory("");
    setDriver("");
    setStatus("Available");
  };

  return (
    <div>
      <h3>Add Fleet</h3>

      <input
        placeholder="Vehicle Reg No"
        value={regNo}
        onChange={(e) => setRegNo(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        <option>Auto</option>
        <option>Car</option>
        <option>Truck</option>
        <option>Bus</option>
      </select>

      <input
        placeholder="Driver Name"
        value={driver}
        onChange={(e) => setDriver(e.target.value)}
      />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Available</option>
        <option>Unavailable</option>
      </select>

      <button onClick={handleSubmit}>Add Fleet</button>
    </div>
  );
}

export default Sidebar;
