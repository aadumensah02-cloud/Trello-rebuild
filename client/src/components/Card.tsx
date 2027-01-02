import type { Card as CardType } from "../types";
import type { Dispatch } from "react";
import type { Action } from "../actions";
import { useState } from "react";

type Props = { card: CardType; listId: string; index: number; dispatch: Dispatch<Action> };

export default function Card({ card, listId, index, dispatch }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(card.title);

  function save() {
    if (draft.trim() !== "" && draft.trim() !== card.title) {
      dispatch({ type: "editCard", cardId: card.id, title: draft.trim() });
    }
    setIsEditing(false);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    const data = JSON.parse(e.dataTransfer.getData("text/plain"))

    dispatch ({
        type: "moveCard",
        cardId: data.cardId,
        fromListId: data.fromListId,
        toListId: listId,
        toIndex: index,
    })
  }

  return (
    <div
      className="card"
      draggable
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      onDragStart={(e) => {
        e.dataTransfer.setData(
          "text/plain",
          JSON.stringify({ cardId: card.id, fromListId: listId}),
        );
        e.dataTransfer.effectAllowed = "move";
      }}
    >
      {isEditing ? (
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") {
              setDraft(card.title);
              setIsEditing(false);
            }
          }}
          autoFocus
          aria-label="list title"
        />
      ) : (
        <h2 onClick={() => setIsEditing(true)}>{card.title}</h2>
      )}
      <button
        aria-label="Delete card"
        onClick={() =>
          dispatch({ type: "deleteCard", cardId: card.id, listId: listId })
        }
      >
        x
      </button>
    </div>
  );
}
