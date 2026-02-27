import React, { useCallback, useState } from "react";
import DeleteButtonCalback from "./DeleteButtonCalback";
import "./UseCallBack.css";

const ArrayOfObject = [
  {
    name: "signup",
    number: 10,
  },
  {
    name: "login",
    number: 20,
  },
  {
    name: "forget",
    number: 30,
  },
];

function UseCallBack() {
  console.log("main");

  const [list, setList] = useState(ArrayOfObject);
  const [button, setButton] = useState(0);
  const [storeing, setStoreing] = useState("");
  const [store, setStore] = useState([]);

  console.log(list);

  const DelteteCall = useCallback(
    (props) => {
      const number = props;
      console.log(number);

      setList(list.filter((list) => list.number !== number));
      console.log(list);
    },
    [list]
  );

  const Serch = useCallback(
    (props) => {
      console.log("serching");

      const text = props;
      setStoreing(text);

      const serching = list.filter((data) =>
        data.name.toLowerCase().includes(text.toLowerCase())
      );
      setStore(serching);
    },
    [list]
  );
  const cha = storeing ? store : list;

  return (
    <div className="container">
      <DeleteButtonCalback list={cha} DelteteCall={DelteteCall} Serch={Serch} />
      <button className="incrementButton" onClick={() => setButton(button + 1)}>
        increment {button}
      </button>
    </div>
  );
}

export default UseCallBack;
