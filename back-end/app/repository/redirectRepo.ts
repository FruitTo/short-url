import dbConnect from "../config/dbConnect";

export default async function redirectRepo(id: string): Promise<string | null> {
  const client = await dbConnect();
  try {
    const { rows } = await client.query(
      "SELECT full_url FROM history WHERE id = $1;",
      [id],
    );

    if (rows.length === 0) {
      return null;
    }

    return rows[0].full_url as string;
  } catch (error) {
    console.error(error);
    return null;
  } finally {
    await client.end();
  }
}
