import React from "react";
import "./DeleteButtonCalback.css";

function DeleteButtonCalback(props) {
  console.log("delete");
  const { list, DelteteCall, Serch } = props;

  console.log(list);

  return (
    <ul className="list">
      {Object.values(list).map((listOf, index) => {
        return (
          <div className="item" key={index}>
            <span className="itemName">{listOf.name}</span>
            <button
              className="deleteButton"
              onClick={() => DelteteCall(listOf.number)}
            >
              delete
            </button>
          </div>
        );
      })}
        <input onChange={(e) => Serch(e.target.value)} type="text" />
    </ul>
  );
}

export default React.memo(DeleteButtonCalback);
