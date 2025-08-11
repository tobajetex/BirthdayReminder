import React from "react";
import Person from "./Person";
const List = ({ profile }) => {
  console.log(profile);
  return (
    <div>
      <ul>
        {profile.map((item) => {
          const { id, name, age, image } = item;
          return <Person key={id} name={name} age={age} image={image} />;
        })}
      </ul>
    </div>
  );
};

export default List;
