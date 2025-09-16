import dbConnect from "../config/dbConnect";
export default async function deleteRepo(id: string): Promise<void> {
    const client = await dbConnect();
    try {
        await client.query("DELETE FROM history WHERE id = $1",
        [id]);
    } catch (error) {
        console.log(error)
    } finally {
        await client.end();
    }

}