import type { Dispatch } from "react";
import type { Action } from "../actions";
import type { List as ListType, Card as CardType } from "../types";
import Card from "./Card";
import ListHeader from "./ListHeader";
import AddCardForm from "./AddCardForm";

type Props = {
  list: ListType;
  cards: Record<string, CardType>;
  boardId: string;
  dispatch: Dispatch<Action>;
};

export default function List({ list, cards, boardId, dispatch }: Props) {
  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const data = JSON.parse(e.dataTransfer.getData("text/plain"));
    const toIndex =
      data.fromListId === list.id
        ? list.cardIds.length - 1
        : list.cardIds.length;

    dispatch({
      type: "moveCard",
      cardId: data.cardId,
      fromListId: data.fromListId,
      toListId: list.id,
      toIndex,
    });
  }

  return (
    <div
      className="list"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <ListHeader
        title={list.title}
        cardCount={list.cardIds.length}
        listId={list.id}
        boardId={boardId}
        dispatch={dispatch}
      />
      {list.cardIds.map((id, index) => (
        <Card key={id} card={cards[id]} listId={list.id} index={index} dispatch={dispatch} />
      ))}
      <AddCardForm listId={list.id} dispatch={dispatch} />
    </div>
  );
}
