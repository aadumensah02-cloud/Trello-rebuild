import type { Card } from "./types";
import type { List } from "./types";

export type Action =
| { type: "addCard"; listId: string; card: Card }
| { type: "deleteCard"; cardId: string; listId: string }
| { type: "editCard"; cardId: string; title: string}
| { type: "addList"; boardId: string; list: List}
| { type: "renameList"; listId: string; title: string}
| { type: "deleteList"; boardId: string; listId: string}
| { type: "moveCard"; cardId: string; fromListId: string; toListId: string; toIndex: number};
