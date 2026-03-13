import React, { useEffect, useState } from "react";
import { getRestock } from "../services/api";
require('react-dom');
window.React2 = require('react');
console.log(window.React1 === window.React2);
function Restock() {

  const [restock, setRestock] = useState([]);

  useEffect(() => {
    getRestock().then(res => setRestock(res.data));
  }, []);

  return (

    <div style={{ padding: "30px" }}>

      <h2>Restock Suggestions</h2>

      {restock.map((r, i) => (
        <p key={i}>
          Order {r.recommended_order} units of {r.medicine}
        </p>
      ))}

    </div>

  );

}

export default Restock;