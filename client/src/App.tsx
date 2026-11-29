import { sampleData } from "./sampleData";
import Card from "./components/Card";

export default function App() {
    return (
        <div>
            <Card card={sampleData.cards.c1}/>
        </div>
    )
}