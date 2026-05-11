import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddMachine() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!name || !price) return alert("Fill all fields");
    alert(`Machine added: ${name} - $${price}`);
    navigate("/");
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Add Machine</h1>
      <input
        className="border p-2 mb-2 w-full"
        placeholder="Machine Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="border p-2 mb-2 w-full"
        placeholder="Price per day"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button
        className="px-4 py-2 bg-green-600 text-white rounded"
        onClick={handleSubmit}
      >
        Add Machine
      </button>
    </div>
  );
}
