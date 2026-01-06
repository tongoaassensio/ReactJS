import React, { useState } from "react";

function MyArray() {
  const [food, setFood] = useState(["C++", "Python", "JavaScript"]);
  const [newFood, setNewFood] = useState("");

  // Add new value
  function handleAdd() {
    if (newFood.trim() === "") return;
    setFood([...food, newFood]);
    setNewFood("");
  }

  // Remove value
  function handleRemove(index) {
    setFood(food.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>Input Your Course</h1>

      <ul>
        {food.map((item, index) => (
          <li
            key={index}
            onClick={() => handleRemove(index)}
            style={{ cursor: "pointer" }}
          >
            {item}
          </li>
        ))}
      </ul>

      <input
        type="text"
        value={newFood}
        onChange={(e) => setNewFood(e.target.value)}
        placeholder="Enter the Course"
      />
      <button onClick={handleAdd}>Add Course</button>
    </div>
  );
}

export default MyArray;
