import { useState } from "react"
import type { Dispatch } from "react"
import type { Action } from "../actions"

type Props = {boardId: string; dispatch: Dispatch<Action> }

export default function AddListForm({boardId, dispatch}: Props) {
    const [title, setTitle] = useState("")

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if(title.trim() === "") return
        dispatch({
            type: "addList",
            boardId,
            list: { id: crypto.randomUUID(), title: title.trim(), cardIds: [] }
        })
        setTitle("")
    }

    return (
        <form onSubmit={handleSubmit}>
            <input 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="___"
                aria-label="New list title" 
            />
            <button type="submit">Add List</button>
        </form>
    )
}