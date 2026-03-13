import React, { useEffect, useState } from "react";
import axios from "axios";
import AddMedicine from "../components/AddMedicine";

function Dashboard() {

    const [medicines, setMedicines] = useState([]);

    const checkExpiry = () => {
        axios.get("http://localhost:8000/check_and_alert")
            .then(() => {
                alert("Expiry check completed. SMS alerts sent.");
            })
            .catch(err => console.error(err));
    };

    useEffect(() => {
        axios.get("http://localhost:8000/inventory")
            .then(response => {
                console.log(response.data);
                setMedicines(response.data);
            })
            .catch(error => {
                console.error(error);
            });
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Medicine Inventory</h2>
            <button onClick={checkExpiry} style={{ marginBottom: "20px" }}>
                Check Expiry & Send Alerts
            </button>

            <table border="1" cellPadding="10" width="100%">
                <thead style={{ backgroundColor: "#2ecc71", color: "white" }}>
                    <tr>
                        <th>Name</th>
                        <th>Batch</th>
                        <th>Quantity</th>
                        <th>Expiry</th>
                        <th>Supplier</th>
                    </tr>
                </thead>

                <tbody>
                    {medicines.length === 0 ? (
                        <tr>
                            <td colSpan="5">No medicines found</td>
                        </tr>
                    ) : (
                        medicines.map((med) => (
                            <tr key={med.id}>
                                <td>{med.name}</td>
                                <td>{med.batch_no}</td>
                                <td>{med.quantity}</td>
                                <td>{med.expiry_date}</td>
                                <td>{med.supplier}</td>
                            </tr>
                        ))
                    )}
                </tbody>

            </table>
            <AddMedicine />
        </div>

    );
}

export default Dashboard;