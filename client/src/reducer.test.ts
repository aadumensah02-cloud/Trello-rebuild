import { describe, it, expect } from "vitest";
import { reducer } from "./reducer";
import type { State } from "./types";

const start: State = {
  boards: { b1: { id: "b1", title: "To-do", listIds: ["l1"] } },
  lists: { l1: { id: "l1", title: "Complete Web-app", cardIds: [] } },
  cards: {},
};

describe("renameList", () => {
  it("changes the title of the list", () => {
    const result = reducer(start, {
      type: "renameList",
      listId: "l1",
      title: "New Web Project",
    });
    expect(result.lists.l1.title).toBe("New Web Project");
  });

  it("does not change the original state", () => {
    reducer(start, {
      type: "renameList",
      listId: "l1",
      title: "New Web Project",
    });
    expect(start.lists.l1.title).toBe("Complete Web-app");
  });

  it("ignores a list id that doesn't not exist", () => {
    const result = reducer(start, {
      type: "renameList",
      listId: "c6",
      title: "X",
    });
    expect(result).toEqual(start);
  });
});

describe("addList", () => {
  const newList = { id: "l2", title: "New UI/UX Project", cardIds: [] };
  it("adds the list and puts its id at the end of the board's listIds", () => {
    const result = reducer(start, {
      type: "addList",
      boardId: "b1",
      list: newList,
    });

    expect(result.lists.l2).toEqual(newList);
    expect(result.boards.b1.listIds).toEqual(["l1", "l2"]);
  });

  it("does not change the original state", () => {
    reducer(start, { type: "addList", boardId: "b1", list: newList });

    expect(start.boards.b1.listIds).toEqual(["l1"]);
  });
});

const startWithCard: State = {
  boards: { b1: { id: "b1", title: "To-do", listIds: ["l1"] } },
  lists: { l1: { id: "l1", title: "Complete Web-App", cardIds: ["c1"] } },
  cards: { c1: { id: "c1", title: "Write tests" } },
};

describe("deleteList", () => {
  it("removes the list, its id from the board, and its cards", () => {
    const result = reducer(startWithCard, {
      type: "deleteList",
      boardId: "b1",
      listId: "l1",
    });

    expect(result.lists.l1).toBeUndefined();
    expect(result.boards.b1.listIds).toEqual([]);
    expect(result.cards.c1).toBeUndefined();
  });

  it("does not change the original state", () => {
    reducer(startWithCard, { type: "deleteList", boardId: "b1", listId: "l1" });

    expect(startWithCard.lists.l1).toBeDefined();
    expect(startWithCard.boards.b1.listIds).toEqual(["l1"]);
    expect(startWithCard.cards.c1).toBeDefined();
  });
});

describe("addCard", () => {
  const newCard = { id: "c2", title: "Project Mobile" };
  it("adds a card and puts its id at the end of the lists cardIds", () => {
    const result = reducer(startWithCard, {
      type: "addCard",
      listId: "l1",
      card: newCard,
    });

    expect(result.cards.c2).toEqual(newCard);
    expect(result.lists.l1.cardIds).toEqual(["c1", "c2"]);
  });

  it("does not change the original state", () => {
    reducer(startWithCard, { type: "addCard", listId: "l1", card: newCard });

    expect(startWithCard.cards.c2).toBeUndefined();
    expect(startWithCard.lists.l1.cardIds).toEqual(["c1"]);
  });
});

describe("editCard", () => {
  it("changes the title of a card", () => {
    const result = reducer(startWithCard, {
      type: "editCard",
      cardId: "c1",
      title: "Completed written tests",
    });

    expect(result.cards.c1.title).toBe("Completed written tests");
  });

  it("does not change the original state", () => {
    reducer(startWithCard, {
      type: "editCard",
      cardId: "c1",
      title: "Completed written tests",
    });

    expect(startWithCard.cards.c1.title).toBe("Write tests");
  });
});

describe("deleteCard", () => {
  it("removes a card and its id from the list", () => {
    const result = reducer(startWithCard, {
      type: "deleteCard",
      cardId: "c1",
      listId: "l1",
    });

    expect(result.cards.c1).toBeUndefined();
    expect(result.lists.l1.cardIds).toEqual([]);
  });

  it("does not change the original state", () => {
    reducer(startWithCard, { type: "deleteCard", cardId: "c1", listId: "l1" });

    expect(startWithCard.cards.c1).toBeDefined();
    expect(startWithCard.lists.l1.cardIds).toEqual(["c1"]);
  });
});

const moveStart: State = {
  boards: { b1: { id: "b1", title: "To-do", listIds: ["l1", "l2", "l3"] } },
  lists: {
    l1: { id: "l1", title: "Todo", cardIds: ["c1", "c2", "c3"] },
    l2: { id: "l2", title: "Work List", cardIds: ["c4"] },
    l3: { id: "l3", title: "School List", cardIds: [] },
  },
  cards: {
    c1: { id: "c1", title: "One" },
    c2: { id: "c2", title: "Two" },
    c3: { id: "c3", title: "Three" },
    c4: { id: "c4", title: "Four" },
  },
};

describe("moveCard", () => {
  it("move a card to another list at the given index", () => {
    const result = reducer(moveStart, {
      type: "moveCard",
      cardId: "c2",
      fromListId: "l1",
      toListId: "l2",
      toIndex: 0,
    });

    expect(result.lists.l1.cardIds).toEqual(["c1", "c3"]);
    expect(result.lists.l2.cardIds).toEqual(["c2", "c4"]);
  });

  it("moves a card down within the same list", () => {
    const result = reducer(moveStart, {
      type: "moveCard",
      cardId: "c1",
      fromListId: "l1",
      toListId: "l1",
      toIndex: 2,
    });

    expect(result.lists.l1.cardIds).toEqual(["c2", "c3", "c1"]);
  });

  it("moves a card up within the same list", () => {
    const result = reducer(moveStart, {
      type: "moveCard",
      cardId: "c3",
      fromListId: "l1",
      toListId: "l1",
      toIndex: 0,
    });

    expect(result.lists.l1.cardIds).toEqual(["c3", "c1", "c2"]);
  });

  it("moves a card into an empty list", () => {
    const result = reducer(moveStart, {
      type: "moveCard",
      cardId: "c1",
      fromListId: "l1",
      toListId: "l3",
      toIndex: 0,
    });

    expect(result.lists.l3.cardIds).toEqual(["c1"]);
  });

  it("does not change the original state", () => {
    reducer(moveStart, {
      type: "moveCard",
      cardId: "c3",
      fromListId: "l1",
      toListId: "l1",
      toIndex: 1,
    });

    expect(moveStart.lists.l1.cardIds).toEqual(["c1", "c2", "c3"]);
  });
});
