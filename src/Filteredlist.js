import React, { useState, useMemo } from "react";

const initialItems = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 3, name: "Cherry" },
  { id: 4, name: "Date" },
  { id: 5, name: "Elderberry" },
  { id: 6, name: "Fig" },
  { id: 7, name: "Grape" },
];

function FilteredList() {
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    console.log("Filtering items...");
    return initialItems.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);
  
  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
      <h1 className="text-xl font-bold mb-2">Fruit List Filter</h1>
      <input
        className="w-full p-2 mb-3 border rounded"
        type="text"
        placeholder="Search fruit..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <ul className="list-disc pl-5">
        {filteredItems.length === 0 ? (
          <li>No fruits found.</li>
        ) : (
          filteredItems.map(item => (
            <li key={item.id}>{item.name}</li>
          ))
        )}
      </ul>
    </div>
  );
}

export default FilteredList;
