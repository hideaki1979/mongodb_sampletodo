'use client'

import { Card as CardType } from "@/types"
import { useState } from "react";

interface CardProps {
    card: CardType;
    onUpdate: (id: string, updates: Partial<CardType>) => Promise<void>;
    onDelete: (id: string) => Promise<void>;
}

export default function Card({ card, onUpdate, onDelete }: CardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(card.title);
    const [description, setDescription] = useState(card.description || '');

    const handleSave = async () => {
        if (title.trim()) {
            await onUpdate(card._id!.toString(), {
                title: title.trim(),
                description: description.trim()
            });
            setIsEditing(false);
        }
    }

    const handleCancel = () => {
        setTitle(card.title);
        setDescription(card.description || '');
        setIsEditing(false);
    }

    const handleDelete = async () => {
        if (confirm('このカードを削除しますか？')) {
            await onDelete(card._id!.toString());
        }
    }

    if (isEditing) {
        return (
            <div className="bg-white rounded-lg shadow-sm border p-3 mb-2">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full mb-2 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
                    placeholder="タイトル"
                />
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full mb-3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none text-gray-800"
                    placeholder="説明"
                />
                <div className="flex gap-2">
                    <button
                        onClick={handleSave}
                        className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                    >
                        保存
                    </button>
                    <button
                        onClick={handleCancel}
                        className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
                    >
                        キャンセル
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border p-3 mb-2 group hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
                <div className="flex-1" onClick={() => setIsEditing(true)}>
                    <h4 className="font-medium text-gray-800 cursor-pointer">
                        {card.title}
                    </h4>
                    {card.description && (
                        <p className="text-gray-600 text-sm mt-1 cursor-pointer">
                            {card.description}
                        </p>
                    )}
                </div>
                <button
                onClick={handleDelete}
                className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 ml-2"
                >
                    ✗
                </button>
            </div>
        </div>
    );
}
