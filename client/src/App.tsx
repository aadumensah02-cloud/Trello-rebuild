import { sampleData } from "./sampleData";
import Card from "./components/Card";
import List from "./components/List";

export default function App() {
    return (
        <div>
            <List list={sampleData.lists.l1} cards={sampleData.cards}></List>
            <Card card={sampleData.cards.c1}/>
            
        </div>
    )
}