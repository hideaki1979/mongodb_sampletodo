'use client'

import { useEffect, useState } from "react";
import { List as ListType, Card as CardType } from "@/types";
import List from "@/components/List";

export default function Home() {
  const [lists, setLists] = useState<ListType[]>([]);
  const [cards, setCards] = useState<CardType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListName, setNewListName] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [listsRes, cardsRes] = await Promise.all([
        fetch('/api/lists'),
        fetch('/api/cards')
      ]);

      const listsData = await listsRes.json();
      const cardsData = await cardsRes.json();

      setLists(listsData);
      setCards(cardsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const handleCreateList = async () => {
    if (!newListName.trim()) return;

    try {
      const res = await fetch('/api/lists', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: newListName.trim() })
      });

      if (res.ok) {
        const newList = await res.json();
        setLists([...lists, newList]);
        setNewListName('');
        setIsAddingList(false);
      }
    } catch (error) {
      console.error('Error creating list:', error);
    }
  };

  const handleUpdateList = async (id: string, updates: Partial<ListType>) => {
    try {
      const res = await fetch(`/api/lists/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updates)
      });

      if (res.ok) {
        const updateList = await res.json();
        setLists(lists.map(list =>
          list._id!.toString() === id ? updateList : list
        ));
      }
    } catch (error) {
      console.error('Error updating list:', error);
    }
  };

  const handleDeleteList = async (id: string) => {
    try {
      const res = await fetch(`/api/lists/${id}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        setLists(lists.filter(list => list._id!.toString() !== id));
        setCards(cards.filter(card => card._id!.toString() !== id));
      }
    } catch (error) {
      console.error('Error deleting list:', error);
    }
  };

  const handleCreateCard = async (listId: string, title: string, description?: string) => {
    try {
      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ listId, title, description })
      });

      if (res.ok) {
        const newCard = await res.json();
        setCards([...cards, newCard]);
      }
    } catch (error) {
      console.error('Error creating card:', error);
    }
  };

  const handleUpdateCard = async (id: string, updates: Partial<CardType>) => {
    try {
      const res = await fetch(`/api/cards/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updates)
      });

      if (res.ok) {
        const updatedCard = await res.json();
        setCards(cards.map(card =>
          card._id!.toString() === id ? updatedCard : card
        ));
      }
    } catch (error) {
      console.error('Error updating card:', error);
    }
  };

  const handleDeleteCard = async (id: string) => {
    try {
      const res = await fetch(`/api/cards/${id}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        setCards(cards.filter(card => card._id!.toString() !== id));
      }
    } catch (error) {
      console.error('Error deleting card:', error);
    }
  };

  const getCardsForList = (listId: string) => {
    return cards.filter(card => card.listId.toString() === listId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="text-3xl">読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          シンプルなTODOアプリ
        </h1>

        <div className="flex gap-6 overflow-x-auto pb-4">
          {lists.map((list) => (
            <List
              key={list._id!.toString()}
              list={list}
              cards={getCardsForList(list._id!.toString())}
              onUpdateList={handleUpdateList}
              onDeleteList={handleDeleteList}
              onCreateCard={handleCreateCard}
              onUpdateCard={handleUpdateCard}
              onDeleteCard={handleDeleteCard}
            />
          ))}

          <div className="bg-gray-200 rounded-lg p-4 w-80 h-fit">
            {isAddingList ? (
              <div>
                <input
                  type="text"
                  value={newListName}
                  onChange={(e) => setNewListName(e.target.value)}
                  className="w-full mb-3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
                  placeholder="リスト名"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleCreateList}
                    className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                  >
                    追加
                  </button>
                  <button
                    onClick={() => {
                      setIsAddingList(false)
                      setNewListName('')
                    }}
                    className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
                  >
                    キャンセル
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsAddingList(true)}
                className="w-full p-3 text-gray-600 hover:text-gray-800 hover:bg-gray-300 rounded-lg border-2 border-dashed border-gray-400 hover:border-gray-500 transition-colors"
              >
                + リストを追加
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
