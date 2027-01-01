import type { Dispatch } from "react";
import type { Action } from "../actions";

type Props = {
  title: string;
  cardCount: number;
  listId: string;
  boardId: string;
  dispatch: Dispatch<Action>;
};

export default function ListHeader({
  title,
  cardCount,
  listId,
  boardId,
  dispatch,
}: Props) {
  return (
    <div className="list-header">
      <h2>{title}</h2>
      <span>{cardCount}</span>
      <button
        aria-label="Delete list"
        onClick={() => dispatch({ type: "deleteList", listId, boardId })}
      >
        x
      </button>
    </div>
  );
}
