import dbConnect from "../config/dbConnect";
export default async function historyRepo(): Promise<any> {
    const client = await dbConnect();
    try {
        const { rows } = await client.query("SELECT id, created_at, short_url, clicked, qrcode_url FROM history;");
        return rows;

    } catch (error) {
        console.log(error)
    } finally {
        await client.end();
    }

}