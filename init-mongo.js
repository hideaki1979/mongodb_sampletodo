// MongoDB初期化スクリプト
// このファイルはMongoDB Shell環境で実行されるため、通常のJavaScriptとは異なる

// todoappデータベースに切り替え
// getSiblingDBはMongoDB Shell専用のメソッド
db = db.getSiblingDB('todoapp');

// アプリケーション用ユーザーを作成
db.createUser({
    user: 'todouser',
    pwd: 'todopassword',
    roles: [
        {
            role: 'readWrite',
            db: 'todoapp'
        }
    ]
});

// listsコレクションを作成し、初期データを投入
db.lists.insertMany([
    {
        _id: new ObjectId(),
        name: 'To Do',
        order: 0,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: new ObjectId(),
        name: 'In Progress',
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: new ObjectId(),
        name: 'Completed',
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date()
    }
]);

// インデックスの作成（パフォーマンス向上のため）
db.lists.createIndex({ "order": 1 });

// cardsコレクション用のインデックス作成
// コレクションは最初のドキュメント挿入時に自動作成される
db.cards.createIndex({ "listId": 1, "order": 1 });
db.cards.createIndex({ "title": "text", "description": "text" }); // 全文検索用

// 初期化完了のログ出力
print("MongoDB initialization completed successfully!");
print("Database: todoapp");
print("User created: todouser");
print("Collections initialized: lists");
print("Indexes created for performance optimization");