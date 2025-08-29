import { getDb } from "@/lib/mongodb";
import { UpdateListRequest } from "@/types";
import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

interface Params {
    id: string;
}

export async function PUT(request: NextRequest, { params }: { params: Promise<Params> }) {
    try {
        const { id } = await params;
        const body: UpdateListRequest = await request.json();

        if (!ObjectId.isValid(id)) {
            return NextResponse.json({ error: 'Invalid list ID' }, { status: 400 });
        }

        const db = await getDb();

        const updateData = {
            ...body,
            updatedAt: new Date()
        };

        const result = await db.collection('lists').updateOne(
            { _id: new ObjectId(id) },
            { $set: updateData }
        );

        if (result.matchedCount === 0) {
            return NextResponse.json({ error: 'List not found' }, { status: 404 });
        }

        const updatedList = await db.collection('lists').findOne({ _id: new ObjectId(id) });

        return NextResponse.json(updatedList, { status: 200 });
    } catch (error) {
        console.error('Error updating list:', error);
        return NextResponse.json({ error: 'Failed to update list' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<Params> }) {
    try {
        const { id } = await params;

        if (!ObjectId.isValid(id)) {
            return NextResponse.json({ error: 'Invalid list ID' }, { status: 400 });
        }

        const db = await getDb();

        // リストに関連するカードも削除
        await db.collection('cards').deleteMany({ listId: new ObjectId(id) });

        const result = await db.collection('lists').deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 0) {
            return NextResponse.json({ error: 'List not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'List deleted successfully' });
    } catch (error) {
        console.error('Error deleting list:', error);
        return NextResponse.json({ error: 'Failed to delete list' }, { status: 500 });
    }
}