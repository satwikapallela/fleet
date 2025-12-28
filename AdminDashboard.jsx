import { useState, useCallback } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import FleetCard from "../components/FleetCard";

function AdminDashboard() {
  const [fleets, setFleets] = useState([]);

  const addFleet = useCallback((fleet) => {
    setFleets((prev) => [...prev, fleet]);
  }, []);

  const updateFleet = useCallback((updatedFleet) => {
    setFleets((prev) =>
      prev.map((fleet) =>
        fleet.id === updatedFleet.id ? updatedFleet : fleet
      )
    );
  }, []);

  const deleteFleet = useCallback((id) => {
    setFleets((prev) => prev.filter((fleet) => fleet.id !== id));
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar addFleet={addFleet} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
          {fleets.map((fleet) => (
            <FleetCard
              key={fleet.id}
              fleet={fleet}
              updateFleet={updateFleet}
              deleteFleet={deleteFleet}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
