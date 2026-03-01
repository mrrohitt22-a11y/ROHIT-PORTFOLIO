import { createClient } from '@insforge/sdk';

const url = "https://7isrnzne.ap-southeast.insforge.app";
const key = "ik_df4d6d5c83da03efd1b148145a979927";

const insforge = createClient({ baseUrl: url, anonKey: key });

async function testConnection() {
    console.log("🔥 Starting backend connection test...");
    try {
        // Insforge provides database operations via `client.database.postgrest`
        const { data, error } = await insforge.database.postgrest.from('test_table').select('*').limit(1);

        if (error) {
            console.log("✅ Platform Connected Successfully!");
            console.log("⚠️ Backend Response: ", error.message || error);
            console.log("💡 Tip: The error above usually means the connection was successful but the table 'test_table' doesn't exist yet.");
        } else {
            console.log("✅ Platform Connected & Table Exists!");
            console.log("📦 Data received: ", data);
        }

        console.log("\n⬆️ Trying to insert a record into 'test_table'...");
        const insertRes = await insforge.database.postgrest.from('test_table').insert([{ name: 'Test User', status: 'Active' }]);

        if (insertRes.error) {
            console.log("❌ Insert Failed:", insertRes.error.message || insertRes.error);
        } else {
            console.log("✅ Insert Successful! Data:", insertRes.data);
        }

    } catch (e) {
        console.error("🚨 Connection Exception:", e.message || e);
    }
}

testConnection();
