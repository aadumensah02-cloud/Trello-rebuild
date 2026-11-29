import type { List as ListType, Card as CardType } from "../types";
import Card from "./Card";
import ListHeader from "./ListHeader";

type Props = { list: ListType; cards: Record<string, CardType> }

export default function List ({ list, cards }: Props) {
    return (
        <div className="list">
            <ListHeader title={list.title} cardCount={list.cardIds.length} />
            {list.cardIds.map(id => (
                <Card key={id} card={cards[id]} />
         ))}
        </div>
    )
}
