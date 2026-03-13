import React, { useState } from "react";
import axios from "axios";

function AddMedicine() {

  const [form, setForm] = useState({
    name: "",
    batch_no: "",
    quantity: "",
    expiry_date: "",
    supplier: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:8000/add_medicine", form)
      .then(() => {
        alert("Medicine added!");
      })
      .catch(err => console.error(err));
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>

      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="batch_no" placeholder="Batch" onChange={handleChange} required />
      <input name="quantity" placeholder="Quantity" onChange={handleChange} required />
      <input type="date" name="expiry_date" onChange={handleChange} required />
      <input name="supplier" placeholder="Supplier" onChange={handleChange} required />

      <button type="submit">Add Medicine</button>

    </form>
  );
}

export default AddMedicine;