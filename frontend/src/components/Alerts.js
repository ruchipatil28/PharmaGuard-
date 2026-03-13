import React, { useEffect, useState } from "react";
import { getAlerts } from "../services/api";
require('react-dom');
window.React2 = require('react');
console.log(window.React1 === window.React2);
function Alerts() {

  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    getAlerts().then(res => setAlerts(res.data));
  }, []);

  return (

    <div style={{ padding: "30px" }}>

      <h2>Expiry Alerts</h2>

      {alerts.map((a, i) => (
        <p key={i}>⚠ {a.name} expires on {a.expiry_date}</p>
      ))}

    </div>

  );

}

export default Alerts;