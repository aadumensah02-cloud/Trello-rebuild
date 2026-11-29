type Props = {title: string; cardCount: number}

export default function ListHeader({title, cardCount}: Props) {
    return (
        <div className="list-header">
            <span>{title}</span>
            <span>{cardCount}</span>
        </div>
    )
}