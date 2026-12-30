
import type { Card as CardType } from "../types";
import type { Dispatch } from "react";
import type { Action } from "../actions";

type Props = {card: CardType; listId: string; dispatch: Dispatch<Action>}

export default function Card({card, listId, dispatch}: Props) {
    return (
        <div className="card">
            <span>{card.title}</span>
            <button 
            aria-label="Delete card" 
            onClick={() => dispatch({ type:"deleteCard", cardId:card.id, listId:listId})} >
               x
            </button>
        </div>

    )
}
      
