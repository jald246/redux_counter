import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./actions";

function App() {
  const counter = useSelector(state => state.counter);
  const isLogged = useSelector(state => state.isLogged);

  const dispatch = useDispatch();

  return (
    <div className="App">
      <h1>Counter: {counter}</h1>
      <div><button className="btn1" onClick={() => dispatch(increment())}> Increase </button></div>
      <div><button className="btn2" onClick={() => dispatch(decrement())}> Decrease </button></div>

      {isLogged ? <h3>Valuable info I shouldn't see</h3> : ''}
    </div>
  );
}

export default App;
