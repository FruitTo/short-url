
import dbConnect from "../config/dbConnect";

export default async function updateClickedRepo(id: string): Promise<void> {
    const client = await dbConnect();
    try {
        await client.query(
            "UPDATE history SET clicked = clicked + 1 WHERE id = $1;",
            [id],
        );

    } catch (error) {
        console.error(error);
    } finally {
        await client.end();
    }
}
