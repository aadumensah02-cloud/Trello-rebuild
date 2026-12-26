import { sampleData } from "./sampleData";

import Board from "./components/Board";

export default function App() {
    return (
        <div>
            <Board board={sampleData.boards.board1} lists={sampleData.lists} cards={sampleData.cards} />
            
        </div>
    )
}