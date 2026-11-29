import { sampleData } from "./sampleData";
import Card from "./components/Card";
import ListHeader from "./components/ListHeader";

export default function App() {
    return (
        <div>
            <Card card={sampleData.cards.c1}/>
            
        </div>
    )
}