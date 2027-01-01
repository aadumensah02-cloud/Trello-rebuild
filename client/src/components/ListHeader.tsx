import { useState } from "react";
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
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  function save() {
    if (draft.trim() !== "" && draft.trim() !== title) {
      dispatch({ type: "renameList", listId, title: draft.trim() });
    }
    setIsEditing(false);
  }

  return (
    <div className="list-header">
      {isEditing ? (
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") {
              setDraft(title);
              setIsEditing(false);
            }
          }}
          autoFocus
          aria-label="list title"
        />
      ) : (
        <h2 onClick={() => setIsEditing(true)}>{title}</h2>
      )}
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
