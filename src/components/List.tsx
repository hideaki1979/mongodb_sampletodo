import { List as ListType, Card as CardType } from "@/types";
import { useState } from "react";
import Card from "./Card";

interface ListProps {
    list: ListType;
    cards: CardType[];
    onUpdateList: (id: string, updates: Partial<ListType>) => Promise<void>;
    onDeleteList: (id: string) => Promise<void>;
    onCreateCard: (listId: string, title: string, description?: string) => Promise<void>;
    onUpdateCard: (id: string, updates: Partial<ListType>) => Promise<void>;
    onDeleteCard: (id: string) => Promise<void>;
}

export default function List({
    list,
    cards,
    onUpdateList,
    onDeleteList,
    onCreateCard,
    onUpdateCard,
    onDeleteCard
}: ListProps) {
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [title, setTitle] = useState(list.name);
    const [isAddingCard, setIsAddingCard] = useState(false);
    const [newCardTitle, setNewCardTitle] = useState('');
    const [newCardDescription, setNewCardDescription] = useState('');

    const handleSaveTitle = async () => {
        if (title.trim()) {
            await onUpdateList(list._id!.toString(), { name: title.trim() });
            setIsEditingTitle(false);
        }
    };

    const handleCancelTitle = () => {
        setTitle(list.name);
        setIsEditingTitle(false);
    }

    const handleDeleteList = async () => {
        if (confirm('このリストとすべてのカードを削除しますか？')) {
            await onDeleteList(list._id!.toString())
        }
    };

    const handleAddCard = async () => {
        if (newCardTitle.trim()) {
            await onCreateCard(list._id!.toString(), newCardTitle.trim(), newCardDescription.trim());
            setNewCardTitle('');
            setNewCardDescription('');
            setIsAddingCard(false);
        }
    };

    const handleCancelAddCard = () => {
        setNewCardTitle('');
        setNewCardDescription('');
        setIsAddingCard(false);
    };

    return (
        <div className="bg-gray-100 rounded-lg p-4 w-80 h-fit">
            <div className="flex justify-between items-center mb-3">
                {isEditingTitle ? (
                    <div className="flex-1">
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full p-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
                            onBlur={handleSaveTitle}
                            autoFocus
                        />
                    </div>
                ) : (
                    <h3
                        className="font-semibold text-gray-800 cursor-pointer flex-1"
                        onClick={() => setIsEditingTitle(true)}
                    >
                        {list.name} ({cards.length})
                    </h3>
                )}
                <button
                    onClick={handleDeleteList}
                    className="text-red-500 hover:text-red-700 ml-2"
                >
                    ✗
                </button>
            </div>

            <div className="space-y-2">
                {cards.map((card) => (
                    <Card
                        key={card._id!.toString()}
                        card={card}
                        onUpdate={onUpdateCard}
                        onDelete={onDeleteCard}
                    />
                ))}
                {isAddingCard ? (
                    <div className="bg-white rounded-lg border p-3">
                        <input
                            type="text"
                            value={newCardTitle}
                            onChange={(e) => setNewCardTitle(e.target.value)}
                            className="w-full mb-2 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
                            placeholder="カードタイトル"
                            autoFocus
                        />

                        <textarea
                            value={newCardDescription}
                            onChange={(e) => setNewCardDescription(e.target.value)}
                            className="w-full mb-3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none text-gray-800"
                            placeholder="説明（任意）"
                        />
                        <div className="flex gap-2">
                            <button
                                onClick={handleAddCard}
                                className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                            >
                                追加
                            </button>
                            <button
                                onClick={handleCancelAddCard}
                                className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
                            >
                                キャンセル
                            </button>
                        </div>
                    </div>
                ) : (
                    <button
                        onClick={() => setIsAddingCard(true)}
                        className="w-full p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors"
                    >
                        + カードを追加
                    </button>
                )}
            </div>
        </div>
    );
}
