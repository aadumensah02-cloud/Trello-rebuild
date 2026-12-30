import { reducer } from "./reducer";
import { sampleData } from "./sampleData";
import Board from "./components/Board";
import { useReducer } from "react";

function App() {
  const [state, dispatch] = useReducer(reducer, sampleData);
  return (
    <Board
      board={state.boards.board1}
      lists={state.lists}
      cards={state.cards}
      dispatch={dispatch}
    />
  );
}

export default App;
