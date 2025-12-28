import React, { useCallback } from "react";

function FleetCard({ fleet, updateFleet, deleteFleet }) {
  const handleDriverUpdate = useCallback(() => {
    const newDriver = prompt("Enter new driver name");
    if (newDriver && newDriver.trim()) {
      updateFleet({ ...fleet, driver: newDriver });
    }
  }, [fleet, updateFleet]);

  const toggleAvailability = useCallback(() => {
    updateFleet({
      ...fleet,
      status:
        fleet.status === "Available" ? "Unavailable" : "Available",
    });
  }, [fleet, updateFleet]);

  const handleDelete = useCallback(() => {
    if (confirm("Are you sure you want to delete this vehicle?")) {
      deleteFleet(fleet.id);
    }
  }, [fleet.id, deleteFleet]);

  return (
    <div>
      <img src="https://via.placeholder.com/150" alt="vehicle" />
      <p>Reg No: {fleet.regNo}</p>
      <p>Category: {fleet.category}</p>
      <p>Driver: {fleet.driver}</p>
      <p>Status: {fleet.status}</p>

      <button onClick={handleDriverUpdate}>Update Driver</button>
      <button onClick={toggleAvailability}>Change Availability</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default React.memo(FleetCard);
