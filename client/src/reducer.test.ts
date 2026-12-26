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
});

describe("addList", () => {
  it("adds the list and puts its id at the end of the board's listIds", () => {
    const newList = { id: "l2", title: "New UI/UX Project", cardIds: [] };
    const result = reducer(start, {
      type: "addList",
      boardId: "b1",
      list: newList,
    });

    expect(result.lists.l2).toEqual(newList);
    expect(result.boards.b1.listIds).toEqual(["l1", "l2"]);
  });
});
