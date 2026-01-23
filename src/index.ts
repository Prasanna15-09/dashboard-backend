import express from "express";
import { eq } from "drizzle-orm";
import { index } from "./db";
import { demoUsers } from "./db/schema";

const app = express();
const port = 8000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to the API");
});

// CREATE
app.post("/users", async (req, res) => {
    const { name, email } = req.body;

    const [user] = await index
        .insert(demoUsers)
        .values({ name, email })
        .returning();

    res.json(user);
});

// READ
app.get("/users/:id", async (req, res) => {
    const id = Number(req.params.id);

    const users = await index
        .select()
        .from(demoUsers)
        .where(eq(demoUsers.id, id));

    res.json(users[0]);
});

// UPDATE
app.put("/users/:id", async (req, res) => {
    const id = Number(req.params.id);
    const { name } = req.body;

    const [updated] = await index
        .update(demoUsers)
        .set({ name })
        .where(eq(demoUsers.id, id))
        .returning();

    res.json(updated);
});

// DELETE
app.delete("/users/:id", async (req, res) => {
    const id = Number(req.params.id);

    await index.delete(demoUsers).where(eq(demoUsers.id, id));
    res.sendStatus(204);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
