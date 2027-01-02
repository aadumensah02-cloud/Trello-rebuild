import { reducer } from "./reducer";
import { sampleData } from "./sampleData";
import Board from "./components/Board";
import { useReducer, useEffect } from "react";
import type { State } from "./types";

const STORAGE_KEY = "trello-state";

function loadState(): State {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      return sampleData;
    }
    return JSON.parse(saved);
  } catch {
    return sampleData;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);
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
