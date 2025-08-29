import { getDb } from "@/lib/mongodb";
import { CardUpdateData, UpdatedCardRequest } from "@/types";
import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

interface Params {
    id: string;
}

export async function PUT(request: NextRequest, { params }: { params: Promise<Params> }) {
    try {
        const { id } = await params;
        const body: UpdatedCardRequest = await request.json();

        if (!ObjectId.isValid(id)) {
            return NextResponse.json({ error: 'Invalid card ID' }, { status: 400 });
        }

        const db = await getDb();

        // 型安全な更新データの構築
        const updateData: CardUpdateData = {
            updatedAt: new Date()
        };

        // 各フィールドを個別に処理
        if (body.title !== undefined) updateData.title = body.title;
        if (body.description !== undefined) updateData.description = body.description;
        if (body.order !== undefined) updateData.order = body.order;

        // listIdの特別処理（文字列をObjectIdに変換）
        if (body.listId && ObjectId.isValid(body.listId)) {
            updateData.listId = new ObjectId(body.listId);
        }

        const result = await db.collection('cards').updateOne(
            { _id: new ObjectId(id) },
            { $set: updateData }
        );

        if (result.matchedCount === 0) {
            return NextResponse.json({ error: 'Card not found' }, { status: 404 });
        }

        const updatedCard = await db.collection('cards').findOne({ _id: new ObjectId(id) });

        return NextResponse.json(updatedCard, { status: 200 });
    } catch (error) {
        console.error('Error updating card:', error);
        return NextResponse.json({ error: 'Failed to update card' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<Params> }) {
    try {
        const { id } = await params;

        if (!ObjectId.isValid(id)) {
            return NextResponse.json({ error: 'Invalid card ID' }, { status: 400 });
        }

        const db = await getDb();

        const result = await db.collection('cards').deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 0) {
            return NextResponse.json({ error: 'Card not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Card deleted successfully' });
    } catch (error) {
        console.error('Error deleting card:', error);
        return NextResponse.json({ error: 'Failed to delete card' }, { status: 500 });
    }
}