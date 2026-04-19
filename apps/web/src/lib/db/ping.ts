import { getPool } from "./pool";

export async function pingDatabase(): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const client = await getPool().connect();
    try {
      await client.query("select 1 as ping");
      return { ok: true };
    } finally {
      client.release();
    }
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return { ok: false, error: message };
  }
}
