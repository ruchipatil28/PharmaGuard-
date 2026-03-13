import React, { useEffect, useState } from "react";
import { getInventory } from "../services/api";
require('react-dom');
window.React2 = require('react');
console.log(window.React1 === window.React2);
function Inventory() {

  const [meds, setMeds] = useState([]);

  useEffect(() => {
    getInventory().then(res => setMeds(res.data));
  }, []);

  return (

    <div style={{ padding: "30px" }}>

      <h2>Inventory</h2>

      <table border="1">

        <thead>
          <tr>
            <th>Name</th>
            <th>Batch</th>
            <th>Quantity</th>
            <th>Expiry</th>
          </tr>
        </thead>

        <tbody>

          {meds.map((m, i) => (

            <tr key={i}>
              <td>{m.name}</td>
              <td>{m.batch_no}</td>
              <td>{m.quantity}</td>
              <td>{m.expiry_date}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default Inventory;