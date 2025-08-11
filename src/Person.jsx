import React from "react";

const Person = ({ name, age, image, id }) => {
  return (
    <div>
      <li key={id} className="person">
        <img src={image} alt={name} />
        <div>
          <h4>{name}</h4>
          <p>{age} years</p>
        </div>
      </li>
    </div>
  );
};

export default Person;
