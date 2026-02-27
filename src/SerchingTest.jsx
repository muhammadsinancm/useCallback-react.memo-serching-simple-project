import React, { useState } from "react";
const serchText = [
  {
    id: 1,
    name: "one",
  },
  {
    id: 2,
    name: "two",
  },
  {
    id: 3,
    name: "three",
  },
];
function SerchingTest() {
  const [serch, setSerch] = useState(serchText);
  setSerch;
  const [cammad, setCammad] = useState("");
  const [store, setStore] = useState([]);

  const Display = (props) => {
    setCammad(props);
    console.log(props);
    setStore(
      serch.filter((texts) =>
        texts.name.toLowerCase().includes(cammad.toLowerCase())
      )
    );
  };
  const text = cammad ? store : serch;

  return (
    <div>
      <input
        onChange={(e) => {
          Display(e.target.value);
        }}
        type="text"
      />

      {text.map((fil) => {
        return (
          <div>
            <h1>{fil.name}</h1>
          </div>
        );
      })}
    </div>
  );
}

export default SerchingTest;
