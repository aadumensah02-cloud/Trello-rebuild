import { useState } from "react"
import type { Dispatch } from "react"
import type { Action } from "../actions"

type Props = { listId: string; dispatch: Dispatch<Action> }

export default function AdCardForm({listId, dispatch}: Props) {
    const [title, setTitle] = useState("")

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if(title.trim() === "") return
        dispatch({
            type: "addCard",
            listId, 
            card: { id: crypto.randomUUID(), title: title.trim()
            }
        })
        setTitle("")
    }

    return (
        <form onSubmit={handleSubmit}>
            <input 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="___"
                aria-label="New card title"
            />
            <button type="submit">Add Card</button>
        </form>
    )
}