import type { Dispatch } from "react";
import type { Action } from "../actions";
import type {
  Board as BoardType,
  List as ListType,
  Card as CardType,
} from "../types";
import List from "./List";
import AddListForm from "./AddListForm";

type Props = {
  board: BoardType;
  lists: Record<string, ListType>;
  cards: Record<string, CardType>;
  dispatch: Dispatch<Action>;
};

export default function Board({ board, lists, cards, dispatch }: Props) {
  return (
    <div className="board">
      <h1>{board.title}</h1>
      <div className="lists">
        {board.listIds.map((id) => (
          <List
            key={id}
            list={lists[id]}
            cards={cards}
            boardId={board.id}
            dispatch={dispatch}
          />
        ))}
        <AddListForm boardId={board.id} dispatch={dispatch} />
      </div>
    </div>
  );
}
