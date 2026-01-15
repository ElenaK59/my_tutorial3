import { useState } from "react";
import "./ListGroup.css";
const ListGroup = (props) => {
  const { items, heading } = props;
  const [selectedId, setSelectedId] = useState("");
  const [selectedStolica, setSelectedStolica] = useState("");
  const onSelectItem = (item) => {
    setSelectedStolica(item.stolica);
    console.log(selectedStolica);
  };
  return (
    <>
      <h1>{heading}</h1>
      {items.length === 0 && <p>Пустой массив стран</p>}
      <div className="Selected-Capital">
        <ul className="List-Group">
          {items.map((item) => (
            <li
              className={
                selectedId === item.id
                  ? "list-group-item-active"
                  : "list-group-item"
              }
              key={item.id}
              onClick={() => {
                setSelectedId(item.id);
                onSelectItem(item);
              }}
            >
              {item.strana}
              {selectedId === item.id && (
                <span>
                  Столица:&nbsp;&nbsp;&nbsp;
                  <strong>{item.stolica}</strong>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default ListGroup;
