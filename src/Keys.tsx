import { KeyboardEvent, useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const [items, setItems] = useState<IItem[]>(props.initialData);

    function handleSave(id: number, newName: string) {
        setItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, name: newName } : item,
            ),
        );
    }

    const sortedItems = [...items].sort((a, b) =>
        props.sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    return (
        <div>
            {sortedItems.map((item) => (
                <EditableItem key={item.id} item={item} onSave={handleSave} />
            ))}
        </div>
    );
}

function EditableItem(props: {
    item: IItem;
    onSave: (id: number, newName: string) => void;
}) {
    const { item, onSave } = props;
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(item.name);

    function startEditing() {
        setValue(item.name);
        setIsEditing(true);
    }

    function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'Enter') {
            onSave(item.id, value);
            setIsEditing(false);
        } else if (event.key === 'Escape') {
            setValue(item.name);
            setIsEditing(false);
        }
    }

    if (isEditing) {
        return (
            <input
                type="text"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
            />
        );
    }

    return <div onClick={startEditing}>{item.name}</div>;
}
