import type { State } from "./types";

export const sampleData: State = {
    boards: {
        board1: {id: "board1", title: "Board 1", listIds: ["l1", "l2", "l3"]},
    },
    lists: {
        l1: {id:"l1", title: "Web Projects", cardIds: ["c1", "c2", "c3", "c4"]},
        l2: {id:"l2", title: "Class Schedule", cardIds: ["c5"]},
        l3: {id:"l3", title: "Today's Schedule", cardIds: []},
    },
    cards: {
        c1: {id:"c1", title:"React Portfolio Webapp"},
        c2: {id:"c2", title:"HTML, CSS Theme Card"},
        c3: {id:"c3", title:"React Uber App"},
        c4: {id:"c4", title:"React Trello App"},
        c5: {id:"c5", title:"Database Class - 2:30PM"},
    },
}