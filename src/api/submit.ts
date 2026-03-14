import type { ApplicationPayload } from '../types';

export async function submitApplication(payload: ApplicationPayload) {
    const response = await fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: `${payload.firstName} ${payload.lastName}` }),
    });
    if (!response.ok) {
        throw new Error(`Submit failed: ${response.status}`);
    }
    return await response.json();
}


