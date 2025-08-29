import { ObjectId } from "mongodb";

export interface List {
    _id?: ObjectId;
    name: string;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface Card {
    _id?: ObjectId;
    listId: ObjectId;
    title: string;
    description?: string;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateListRequest {
    name: string;
}

export interface UpdateListRequest {
    name?: string;
    order?: string;
}

export interface CreatedCardRequest {
    listId: string;
    title: string;
    description?: string;
}

export interface UpdatedCardRequest {
    title?: string;
    description?: string;
    listId: string;
    order?: number;
}

export interface CardUpdateData {
    title?: string;
    description?: string;
    listId?: ObjectId;  // 文字列からObjectIdに変換される
    order?: number;
    updatedAt: Date;    // 必須フィールド
}