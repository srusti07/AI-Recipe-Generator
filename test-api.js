const http = require('http');

async function testGeneration() {
    console.log("1. Logging in...");

    // Assuming credentials provider allows any email/password since we bypassed password check
    const loginRes = await fetch("http://localhost:3000/api/auth/callback/credentials", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
            email: "test@example.com",
            password: "password123",
            redirect: "false"
        }),
        redirect: "manual"
    });

    const cookies = loginRes.headers.get('set-cookie');
    console.log("Login Status:", loginRes.status);

    if (!cookies) {
        console.log("Failed to get session cookie", await loginRes.text());
        return;
    }

    // Extract auth cookie
    const authCookie = cookies.split(',').map(c => c.split(';')[0]).find(c => c.includes('auth.session-token'));
    console.log("Auth Cookie:", authCookie ? "Found" : "Not Found");

    if (!authCookie) {
        console.log("Response headers:", loginRes.headers);
        return;
    }

    console.log("2. Hitting Generate API...");
    const genRes = await fetch("http://localhost:3000/api/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Cookie": authCookie
        },
        body: JSON.stringify({
            ingredients: "chicken, rice",
            time: "30",
            goal: "High Protein",
            skillLevel: "Intermediate"
        })
    });

    console.log("Generate Status:", genRes.status);
    const data = await genRes.text();
    console.log("Response:", data);
}

testGeneration().catch(console.error);
