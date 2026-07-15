"use client";

import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../redux/counterSlice";

export default function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <div className="card">
        <h1>Redux Counter</h1>

        <h2>{count}</h2>

        <div className="btn-group">
          <button
            className="btn increment"
            onClick={() => dispatch(increment())}
          >
            +
          </button>

          <button
            className="btn reset"
            onClick={() => dispatch(reset())}
          >
            Reset
          </button>

          <button
            className="btn decrement"
            onClick={() => dispatch(decrement())}
          >
            -
          </button>
        </div>
      </div>
    </div>
  );
}