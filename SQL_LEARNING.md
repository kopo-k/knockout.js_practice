# SQL学習ガイド

MySQL環境でSQLの基礎を学ぶための実践ガイドです。

---

## 📋 目次

1. [接続方法](#接続方法)
2. [基本操作](#基本操作)
3. [テーブル作成（CREATE）](#テーブル作成create)
4. [データ追加（INSERT）](#データ追加insert)
5. [データ参照（SELECT）](#データ参照select)
6. [データ更新（UPDATE）](#データ更新update)
7. [データ削除（DELETE）](#データ削除delete)
8. [実践演習](#実践演習)

---

## 接続方法

### MySQLコンテナに接続

```bash
# 方法1: docker-composeを使う（推奨）
docker-compose exec mysql mysql -uroot -ppassword mydb

# 方法2: 外部から接続
mysql -h localhost -P 13306 -uuser -puserpass mydb
```

### 基本的な終了方法

```sql
-- MySQLから抜ける
exit;
-- または
quit;
```

---

## 基本操作

### データベース操作

```sql
-- データベース一覧を表示
SHOW DATABASES;

-- データベースを選択（使用する）
USE mydb;

-- 現在使用中のデータベースを確認
SELECT DATABASE();
```

### テーブル操作

```sql
-- テーブル一覧を表示
SHOW TABLES;

-- テーブルの構造を確認
DESCRIBE テーブル名;
-- または
DESC テーブル名;
-- または
SHOW COLUMNS FROM テーブル名;
```

---

## テーブル作成（CREATE）

### 基本構文

```sql
CREATE TABLE テーブル名 (
    カラム名1 データ型 制約,
    カラム名2 データ型 制約,
    ...
);
```

### データ型

| データ型 | 説明 | 例 |
|---------|------|-----|
| `INT` | 整数 | `age INT` |
| `VARCHAR(n)` | 可変長文字列（最大n文字） | `name VARCHAR(50)` |
| `TEXT` | 長いテキスト | `description TEXT` |
| `DATE` | 日付（YYYY-MM-DD） | `birthday DATE` |
| `DATETIME` | 日時 | `created_at DATETIME` |
| `TIMESTAMP` | タイムスタンプ | `updated_at TIMESTAMP` |
| `BOOLEAN` | 真偽値 | `is_active BOOLEAN` |
| `DECIMAL(m,n)` | 固定小数点（m桁中n桁が小数） | `price DECIMAL(10,2)` |

### よく使う制約

| 制約 | 説明 |
|------|------|
| `PRIMARY KEY` | 主キー（一意で必須） |
| `NOT NULL` | NULL（空）を許可しない |
| `UNIQUE` | 重複を許可しない |
| `AUTO_INCREMENT` | 自動採番（主に主キーで使用） |
| `DEFAULT 値` | デフォルト値を設定 |

### 実践例1: usersテーブル

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    age INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 実践例2: productsテーブル

```sql
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INT DEFAULT 0,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## データ追加（INSERT）

### 基本構文

```sql
-- すべてのカラムに値を指定
INSERT INTO テーブル名 VALUES (値1, 値2, ...);

-- カラムを指定して追加（推奨）
INSERT INTO テーブル名 (カラム1, カラム2, ...) VALUES (値1, 値2, ...);

-- 複数行を一度に追加
INSERT INTO テーブル名 (カラム1, カラム2) VALUES
    (値1, 値2),
    (値3, 値4),
    (値5, 値6);
```

### 実践例

```sql
-- 1件追加
INSERT INTO users (name, email, age) VALUES ('山田太郎', 'taro@example.com', 25);

-- 複数件追加
INSERT INTO users (name, email, age) VALUES
    ('佐藤花子', 'hanako@example.com', 30),
    ('鈴木一郎', 'ichiro@example.com', 28),
    ('田中美咲', 'misaki@example.com', 22);

-- 一部のカラムだけ指定（ageは省略、NULLになる）
INSERT INTO users (name, email) VALUES ('高橋健太', 'kenta@example.com');
```

---

## データ参照（SELECT）

### 基本構文

```sql
-- すべてのカラムを取得
SELECT * FROM テーブル名;

-- 特定のカラムだけ取得
SELECT カラム1, カラム2 FROM テーブル名;

-- 条件を指定
SELECT * FROM テーブル名 WHERE 条件;

-- 並び替え
SELECT * FROM テーブル名 ORDER BY カラム名 ASC/DESC;

-- 件数制限
SELECT * FROM テーブル名 LIMIT 件数;
```

### WHERE句（条件指定）

```sql
-- 等しい
SELECT * FROM users WHERE age = 25;

-- より大きい/小さい
SELECT * FROM users WHERE age > 25;
SELECT * FROM users WHERE age >= 25;
SELECT * FROM users WHERE age < 30;

-- 範囲指定
SELECT * FROM users WHERE age BETWEEN 20 AND 30;

-- あいまい検索
SELECT * FROM users WHERE name LIKE '%田%';  -- 「田」を含む
SELECT * FROM users WHERE name LIKE '山%';   -- 「山」で始まる
SELECT * FROM users WHERE name LIKE '%郎';   -- 「郎」で終わる

-- NULL判定
SELECT * FROM users WHERE age IS NULL;
SELECT * FROM users WHERE age IS NOT NULL;

-- 複数条件（AND/OR）
SELECT * FROM users WHERE age >= 20 AND age < 30;
SELECT * FROM users WHERE name = '山田太郎' OR name = '佐藤花子';

-- IN（複数の値のいずれか）
SELECT * FROM users WHERE age IN (20, 25, 30);
```

### ORDER BY（並び替え）

```sql
-- 昇順（小さい→大きい、あ→ん）
SELECT * FROM users ORDER BY age ASC;

-- 降順（大きい→小さい、ん→あ）
SELECT * FROM users ORDER BY age DESC;

-- 複数カラムで並び替え
SELECT * FROM users ORDER BY age DESC, name ASC;
```

### LIMIT（件数制限）

```sql
-- 最初の5件
SELECT * FROM users LIMIT 5;

-- 3件目から5件取得（オフセット）
SELECT * FROM users LIMIT 5 OFFSET 2;
-- または
SELECT * FROM users LIMIT 2, 5;
```

### 集約関数

```sql
-- 件数を数える
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM users WHERE age >= 20;

-- 合計
SELECT SUM(age) FROM users;

-- 平均
SELECT AVG(age) FROM users;

-- 最大値・最小値
SELECT MAX(age) FROM users;
SELECT MIN(age) FROM users;
```

### GROUP BY（グループ化）

```sql
-- 年齢ごとの人数
SELECT age, COUNT(*) FROM users GROUP BY age;

-- 年齢ごとの人数（2人以上のみ）
SELECT age, COUNT(*) as count
FROM users
GROUP BY age
HAVING count >= 2;
```

---

## データ更新（UPDATE）

### 基本構文

```sql
UPDATE テーブル名 SET カラム1 = 値1, カラム2 = 値2 WHERE 条件;
```

### ⚠️ 重要な注意

**WHERE句を忘れると全てのレコードが更新されます！**

```sql
-- 危険！全員の名前が変わる
UPDATE users SET name = '山田太郎';

-- 正しい：特定の人だけ更新
UPDATE users SET name = '山田太郎' WHERE id = 1;
```

### 実践例

```sql
-- 1件更新
UPDATE users SET age = 26 WHERE id = 1;

-- 複数カラムを更新
UPDATE users SET name = '山田次郎', age = 26 WHERE id = 1;

-- 条件に合致する複数件を更新
UPDATE users SET age = age + 1 WHERE age < 30;

-- 計算式を使う
UPDATE products SET price = price * 1.1 WHERE stock > 0;
```

---

## データ削除（DELETE）

### 基本構文

```sql
DELETE FROM テーブル名 WHERE 条件;
```

### ⚠️ 重要な注意

**WHERE句を忘れると全てのレコードが削除されます！**

```sql
-- 危険！全データが消える
DELETE FROM users;

-- 正しい：特定のレコードだけ削除
DELETE FROM users WHERE id = 1;
```

### 実践例

```sql
-- 1件削除
DELETE FROM users WHERE id = 1;

-- 条件に合致する複数件を削除
DELETE FROM users WHERE age < 18;

-- 複数条件
DELETE FROM users WHERE age IS NULL AND created_at < '2024-01-01';
```

### テーブルを空にする

```sql
-- すべてのデータを削除（遅い）
DELETE FROM users;

-- テーブルを初期化（速い、AUTO_INCREMENTもリセット）
TRUNCATE TABLE users;
```

---

## 実践演習

### 演習1: 学生管理システム

```sql
-- テーブル作成
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    grade INT NOT NULL,
    score INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- データ追加
INSERT INTO students (name, grade, score) VALUES
    ('山田太郎', 1, 85),
    ('佐藤花子', 2, 92),
    ('鈴木一郎', 1, 78),
    ('田中美咲', 3, 95),
    ('高橋健太', 2, 88);

-- 課題1: すべての学生を表示
SELECT * FROM students;

-- 課題2: 1年生だけ表示
SELECT * FROM students WHERE grade = 1;

-- 課題3: 点数が90点以上の学生
SELECT * FROM students WHERE score >= 90;

-- 課題4: 点数が高い順に表示
SELECT * FROM students ORDER BY score DESC;

-- 課題5: 学年ごとの平均点
SELECT grade, AVG(score) as average_score
FROM students
GROUP BY grade
ORDER BY grade;

-- 課題6: 太郎くんの点数を90点に更新
UPDATE students SET score = 90 WHERE name = '山田太郎';

-- 課題7: 3年生を削除
DELETE FROM students WHERE grade = 3;
```

### 演習2: 商品在庫管理

```sql
-- テーブル作成
CREATE TABLE inventory (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    price DECIMAL(10, 2) NOT NULL,
    stock INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- データ追加
INSERT INTO inventory (product_name, category, price, stock) VALUES
    ('ノートPC', '電子機器', 98000.00, 15),
    ('マウス', '電子機器', 2500.00, 50),
    ('デスク', '家具', 35000.00, 8),
    ('椅子', '家具', 25000.00, 12),
    ('モニター', '電子機器', 28000.00, 20);

-- 課題1: 在庫が10個以下の商品
SELECT * FROM inventory WHERE stock <= 10;

-- 課題2: 電子機器カテゴリの商品を価格順に表示
SELECT * FROM inventory WHERE category = '電子機器' ORDER BY price DESC;

-- 課題3: カテゴリごとの商品数
SELECT category, COUNT(*) as product_count
FROM inventory
GROUP BY category;

-- 課題4: マウスを5個販売（在庫を減らす）
UPDATE inventory SET stock = stock - 5 WHERE product_name = 'マウス';

-- 課題5: すべての商品を10%値上げ
UPDATE inventory SET price = price * 1.1;
```

---

## 📚 次のステップ

### 学習が進んだら挑戦

1. **JOIN（結合）**: 複数のテーブルを組み合わせる
2. **サブクエリ**: SELECT文の中にSELECT文
3. **インデックス**: 検索を高速化
4. **トランザクション**: 複数の処理をまとめて実行
5. **ビュー**: よく使うクエリを保存

### 便利なコマンド

```sql
-- クエリの実行計画を見る（パフォーマンス分析）
EXPLAIN SELECT * FROM users WHERE age > 20;

-- テーブルの削除
DROP TABLE テーブル名;

-- テーブル構造の変更（カラム追加）
ALTER TABLE users ADD COLUMN phone VARCHAR(20);

-- テーブル構造の変更（カラム削除）
ALTER TABLE users DROP COLUMN phone;
```

---

## 🎯 学習のポイント

1. **WHERE句は必ずつける習慣**を（UPDATE/DELETE時）
2. **まずSELECTで確認**してからUPDATE/DELETE
3. **小さく試す**：本番データで試す前にテストデータで
4. **エラーを恐れない**：エラーメッセージをよく読む
5. **実際に手を動かす**：読むだけでなく実際に実行する

---

## 接続情報

```
ホスト: localhost
ポート: 13306
データベース: mydb
ユーザー: user
パスワード: userpass
```

---

**Good Luck! 🚀**
