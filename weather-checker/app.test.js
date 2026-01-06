import test, { after, before, describe } from 'node:test';
import assert from 'node:assert';
import { app } from './app.js';


describe('POST /check-wether', () => {
    let server;
    const PORT = 3000

    before(() => {
        server = app.listen(PORT)
    })

    after(() => {
        server.close()
    })

    test('should return json with safe: true and message: All conditions are good for hiking!', async () => {
        const res = await fetch('http://localhost:3000/check-wether', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                temperature: 25,
                windSpeed: 45
            })
        })

        const data = await res.json()
        
        assert.deepEqual({
            "safe": true,
            "message": "All conditions are good for hiking!"
        }, data)
    })
})