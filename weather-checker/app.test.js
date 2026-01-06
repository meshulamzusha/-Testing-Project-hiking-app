import test, { before, after } from 'node:test';
import assert from 'node:assert';
import { app } from './app.js';


test('POST /check-weather', async (t) => {
    let server;
    const PORT = 3000

    t.before(() => {
        server = app.listen(PORT)
    })

    t.after(() => {
        server.close()
    })

    await t.test('should return json with safe: true and message: All conditions are good for hiking!', async () => {
        const res = await fetch('http://localhost:3000/check-wether', {
            method: "POST",
            headers: {
                "Content-Type": "application/jsn"
            },
            body: JSON.stringify({
                temperature: 25,
                windSpeed: 600
            })
        })

        // const data = await res.json()
        console.log(res);
        
        assert.deepEqual({
            "safe": true,
            "message": "All conditions are good for hiking!"
        }, data)
    })
})