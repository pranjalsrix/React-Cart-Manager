import { useReducer} from "react";
import "./index.css";

const initialState = {
  items: [],
  total: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM":
      return {
        ...state,
        items: [...state.items, action.payload],
        total: state.total + action.payload.price,
      };

    case "REMOVE_ITEM": {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (!item) return state;

      return {
        ...state,
        items: state.items.filter(
          (item) => item.id !== action.payload
        ),
        total: state.total - item.price,
      };
    }

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  function handleSubmit(e) {
    e.preventDefault();
    const name = e.target.productName.value;
    const price = Number(e.target.productPrice.value);

    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: crypto.randomUUID(),
        name,
        price,
      },
    });

    e.target.reset();
  }

  function handleRemove(id) {
    dispatch({
      type: "REMOVE_ITEM",
      payload: id,
    });
  }

  function handleClear() {
    dispatch({
      type: "CLEAR_CART",
    });
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Product name:
          <input name="productName" type="text" />
        </label>

        <label>
          Price:
          <input name="productPrice" type="number" />
        </label>

        <button type="submit">Add product</button>
      </form>

      <div>
        <button onClick={handleClear} data-action="clear">
          Clear cart
        </button>
      </div>
      <h3>Cart Summary</h3>
      <p>
        <strong>Total:</strong> ₹{state.total.toFixed(2)}
      </p>

      <ul>
        {state.items.map((item) => (
          <li key={item.id}>
            Name: {item.name} | Price: ₹{item.price.toFixed(2)} | <button onClick={()=>handleRemove(item.id)}>
          Remove item
        </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;