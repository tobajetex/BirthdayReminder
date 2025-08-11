import data from "./data";
import React, { useState } from "react";
import List from "./List";
const App = () => {
  const [list, setList] = useState(data);
  const hadleDeleteAll = () => {
    setList([]);
  };
  return (
    <main>
      <div className="container">
        <h3>Birthday Reminder - Starter</h3>;
        <p>The number of item in the list is {list.length}</p>
        <List profile={list} />
        <button onClick={hadleDeleteAll} className="btn">
          Clear All
        </button>
      </div>
    </main>
  );
};
export default App;
