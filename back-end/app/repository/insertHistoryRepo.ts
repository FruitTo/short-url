import dbConnect from "../config/dbConnect";

export default async function insertHistoryRepo(id: string, full_url:string, short_url: string, qrcode_url:string, create_at: string): Promise<void> {
    const client = await dbConnect();
    try {
        await client.query(
            "INSERT INTO history (id, full_url, short_url, qrcode_url, created_at) VALUES ($1, $2, $3, $4, $5);",
            [id, full_url, short_url, qrcode_url, create_at],
        );
    }catch(error){
        console.log(error)
    } finally {
        await client.end();
    }
}
