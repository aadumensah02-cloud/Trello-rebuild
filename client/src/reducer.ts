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
    default:
      return state;
  }
}
