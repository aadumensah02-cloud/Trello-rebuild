import type { State } from "./types";
import type { Action } from "./actions";

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "renameList":
        if(!state.lists[action.listId]) return state;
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
    case "deleteList": {
      const list = state.lists[action.listId];

      const newLists = { ...state.lists };
      delete newLists[action.listId];

      const newCards = { ...state.cards };
      for (const cardId of list.cardIds) {
        delete newCards[cardId];
      }

      return {
        ...state,
        lists: newLists,
        cards: newCards,
        boards: {
          ...state.boards,
          [action.boardId]: {
            ...state.boards[action.boardId],
            listIds: state.boards[action.boardId].listIds.filter(
              (id) => id !== action.listId,
            ),
          },
        },
      };
    }
    case "addCard":
      return {
        ...state,
        cards: {
          ...state.cards,
          [action.card.id]: action.card,
        },
        lists: {
          ...state.lists,
          [action.listId]: {
            ...state.lists[action.listId],
            cardIds: [...state.lists[action.listId].cardIds, action.card.id],
          },
        },
      };
    case "editCard":
      return {
        ...state,
        cards: {
          ...state.cards,
          [action.cardId]: {
            ...state.cards[action.cardId],
            title: action.title,
          },
        },
      };
    case "deleteCard": {
      const newCards = { ...state.cards };
      delete newCards[action.cardId];

      return {
        ...state,
        cards: newCards,
        lists: {
          ...state.lists,
          [action.listId]: {
            ...state.lists[action.listId],
            cardIds: state.lists[action.listId].cardIds.filter(
              (id) => id !== action.cardId,
            ),
          },
        },
      };
    }
    case "moveCard": {
      const from = state.lists[action.fromListId];
      const to = state.lists[action.toListId];

      const newFromIds = from.cardIds.filter((id) => id !== action.cardId);
      const base = action.fromListId === action.toListId ? newFromIds : to.cardIds
      const newToIds = [
        ...base.slice(0, action.toIndex),
        action.cardId,
        ...base.slice(action.toIndex),
      ];

      return {
        ...state,
        lists: {
          ...state.lists,
          [action.fromListId]: { ...from, cardIds: newFromIds },
          [action.toListId]: { ...to, cardIds: newToIds },
        },
      };
    }

    default:
      return state;
  }
}
