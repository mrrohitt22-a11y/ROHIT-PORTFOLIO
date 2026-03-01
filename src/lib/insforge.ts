import { createClient } from '@insforge/sdk';

// Get the URL and Key from environment variables
const insforgeUrl = import.meta.env.VITE_INSFORGE_URL;
const insforgeAnonKey = import.meta.env.VITE_INSFORGE_ANON_KEY;

// Throw an error if they are not provided (to help with debugging)
if (!insforgeUrl || !insforgeAnonKey) {
    throw new Error('Missing Insforge environment variables. Check your .env.local file.');
}

// Create and export the Insforge client
export const insforge = createClient({
    baseUrl: insforgeUrl,
    anonKey: insforgeAnonKey
});
