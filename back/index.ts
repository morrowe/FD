import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import { Pool } from 'pg';

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: '1234',
    port: 5432,
});

const port: number = 3000;

app.get('/api/trendingfood', async (_req: Request, res: Response) => {
    try {
        const result = await pool.query(`SELECT id, img, name, price FROM trendingfood ORDER BY id ASC`);
        res.json(result.rows);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'database error' });
    }
});



app.listen(port, () => console.log(`Server running on port ${port}`));