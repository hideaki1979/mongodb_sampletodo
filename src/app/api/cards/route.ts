import { getDb } from "@/lib/mongodb";
import { CreatedCardRequest } from "@/types";
import { ObjectId, OrderedBulkOperation } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const listId = searchParams.get('listId');

        const db = await getDb();

        let query = {};
        if (listId && ObjectId.isValid(listId)) {
            query = { listId: new ObjectId(listId) };
        }

        const cards = await db.collection('cards').find(query).sort({ order: 1 }).toArray();

        return NextResponse.json(cards);
    } catch (error) {
        console.error('Error fetching cards:', error);
        return NextResponse.json({ error: 'Failed to fetch cards' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body: CreatedCardRequest = await request.json();
        const { listId, title, description } = body;

        if (!title?.trim()) {
            return NextResponse.json({ error: 'Card title is required' }, { status: 400 });
        }

        if (!listId || !ObjectId.isValid(listId)) {
            return NextResponse.json({ error: 'Valid list ID is required' }, { status: 400 });
        }

        const db = await getDb();

        // 指定されたリストのカード数を取得して順序を決定
        const cardCount = await db.collection('cards').countDocuments({ listId: new ObjectId(listId) });

        const newCard = {
            listId: new ObjectId(listId),
            title: title.trim(),
            description: description?.trim() || '',
            order: cardCount,
            createdAt: new Date(),
            updatedAt: new Date()
        }

        const result = await db.collection('cards').insertOne(newCard);

        const createdCard = await db.collection('cards').findOne({ _id: result.insertedId });

        return NextResponse.json(createdCard, { status: 201 });
    } catch (error) {
        console.error('Error creating card:', error);
        return NextResponse.json({ error: 'Failed to create card' }, { status: 500 });
    }
}