import { Fragment } from "react/jsx-runtime";

function ListGroup() {
  let items = ["new york", "colombia", "china", "peru es clave", "salvador"];

  return (
    <>
      <h1>Lista</h1>

      {items.length === 0 && <p> no items</p>}

      <ul className="list-group">
        {items.map((items, index) => (
          <li
            className="list-group-item"
            key={items}
            onClick={(event) => console.log(event)}
          >
            {" "}
            {items}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
