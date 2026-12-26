import type { State } from "./types";
import type { Action } from "./actions";

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "renameList":
      return {
        ...state,
        lists: {
          ...state.lists,
          [action.listId]: {
            ...state.lists[action.listId],
            title: action.title,
          },
        },
      };

    case "addList":
      return {
        ...state,
        lists: {
          ...state.lists,
          [action.list.id]: action.list,
        },
        boards: {
          ...state.boards,
          [action.boardId]: {
            ...state.boards[action.boardId],
            listIds: [...state.boards[action.boardId].listIds, action.list.id],
          },
        },
      };

    default:
      return state;
  }
}
