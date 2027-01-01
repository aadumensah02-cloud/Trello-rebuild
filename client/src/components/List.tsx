import type { Dispatch } from "react";
import type { Action } from "../actions";
import type { List as ListType, Card as CardType } from "../types";
import Card from "./Card";
import ListHeader from "./ListHeader";
import AddCardForm from "./AddCardForm";

type Props = {
  list: ListType;
  cards: Record<string, CardType>;
  dispatch: Dispatch<Action>;
};

export default function List({ list, cards, dispatch }: Props) {
  return (
    <div className="list">
      <ListHeader title={list.title} cardCount={list.cardIds.length} />
      {list.cardIds.map((id) => (
        <Card key={id} card={cards[id]} listId={list.id} dispatch={dispatch} />
      ))}
      <AddCardForm listId={list.id} dispatch={dispatch} />
    </div>
  );
}
