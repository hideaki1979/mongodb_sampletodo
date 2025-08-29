import { getDb } from "@/lib/mongodb";
import { CreateListRequest } from "@/types";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
    try {
        const db = await getDb();
        const lists = await db.collection('lists').find({}).sort({ order: 1 }).toArray();
        return NextResponse.json(lists);
    } catch (error) {
        console.error('Error fetching lists:', error);
        return NextResponse.json({ error: 'Failed to fetch lists' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body: CreateListRequest = await request.json();
        const { name } = body;

        if (!name?.trim()) {
            return NextResponse.json({ error: 'List name is required' }, { status: 400 });
        }

        const db = await getDb();

        // 現在のリスト数を取得して順序を決定
        const listCount = await db.collection('lists').countDocuments();

        const newList = {
            name: name.trim(),
            order: listCount,
            createdAt: new Date(),
            updatedAt: new Date()
        }

        const result = await db.collection('lists').insertOne(newList);

        const createdList = await db.collection('lists').findOne({ _id: result.insertedId });

        return NextResponse.json(createdList, { status: 201 });
    } catch (error) {
        console.error('Error creating list:', error);
        return NextResponse.json({ error: 'Failed to create list' }, { status: 500 });
    }
}