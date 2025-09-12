# Short URL Project

## เริ่มต้นใช้งาน

### 1) Clone localhost branch
```bash
git clone -b localhost --single-branch git@github.com:FruitTo/short-url.git
cd short-url
```

### 2) รัน Front-end
```bash
cd front-end
npm install
npm run dev
```

### 3) รัน Back-end (API)
```bash
cd ../back-end
npm install
npm install -g ts-node
```

สร้างไฟล์ **`.env`** ในโฟลเดอร์ `back-end`  
และใส่ค่าดังนี้:
```env
SERVER_PORT = 3000
PG_USER = "user"
PG_DB = "database name"
PG_PORT = 5432
PG_PASSWORD = "password"
PG_HOST = localhost
```

รันเซิร์ฟเวอร์:
```bash
ts-node ./app/index.ts
```

หากรันสำเร็จ จะเห็นข้อความ:
```
Server : 3000 is online.
```

---

## การตั้งค่าฐานข้อมูล (PostgreSQL)

เชื่อมต่อไปยังฐานข้อมูลของคุณ แล้วสร้างตาราง **`history`** ด้วยคำสั่งนี้:

```sql
CREATE TABLE public.history (
  id varchar(10) NOT NULL,
  full_url varchar(500) NOT NULL,
  short_url varchar(100) NOT NULL,
  file_path varchar(100) NOT NULL,
  qrcode_url varchar(100) NOT NULL,
  clicked int4 DEFAULT 0 NOT NULL,
  created_at varchar(10) NOT NULL,
  CONSTRAINT history_file_path_key UNIQUE (file_path),
  CONSTRAINT history_pkey PRIMARY KEY (id),
  CONSTRAINT history_qrcode_url_key UNIQUE (qrcode_url),
  CONSTRAINT history_short_url_key UNIQUE (short_url)
);
```

> **หมายเหตุ:** หาก URL ของคุณมีความยาวมาก อาจต้องเพิ่มความยาวของคอลัมน์ `full_url` ตามการใช้งานจริง
