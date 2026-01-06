const http = require('http');

// Simple ObjectId generator for mocking
function generateObjectId() {
    var timestamp = (new Date().getTime() / 1000 | 0).toString(16);
    return timestamp + 'xxxxxxxxxxxxxxxx'.replace(/[x]/g, function() {
        return (Math.random() * 16 | 0).toString(16);
    }).toLowerCase();
}

const BASE_URL = 'http://localhost:3000/api/v1';

async function request(method, path, body = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: `/api/v1${path}`,
            method: method,
            headers: { 'Content-Type': 'application/json' },
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    try { resolve(JSON.parse(data)); } catch (e) { resolve(data); }
                } else {
                    reject({ statusCode: res.statusCode, data });
                }
            });
        });
        
        req.on('error', reject);
        if (body) req.write(JSON.stringify(body));
        req.end();
    });
}

async function runTests() {
    console.log('Starting Final Verification of YOUR modules...');
    try {
        // 1. Shipping
        const shipping = await request('POST', '/shipping', { type: 'EMS', cost: 50, detail: 'Test' });
        console.log('Shipping OK:', shipping._id);

        // 2. Runner (Using logic prepared by friend/me for base)
        const uniqueEmail = `test${Date.now()}@example.com`;
        const runner = await request('POST', '/runner/register', {
            firstName: 'Test', lastName: 'User', dateOfBirth: '2000-01-01',
            gender: 'Male', citizenId: '1234567890123', phoneNumber: '0812345678',
            email: uniqueEmail, address: 'Test Address'
        });
        console.log('Runner OK:', runner._id);

        // 3. Registration (YOUR Module - Linking to Friend's future modules via ID)
        const catId = generateObjectId();
        const priceId = generateObjectId();
        const reg = await request('POST', '/registration', {
            runner_id: runner._id, shipping_id: shipping._id,
            category_id: catId, price_id: priceId,
            shirt_size: 'L', bib_number: '999'
        });
        console.log('Registration OK:', reg._id);

        // 4. Payment (YOUR Module)
        const payment = await request('POST', '/payment', {
            reg_id: reg._id, total_amount: 500,
            payment_method: 'PromptPay', status: 'Success'
        });
        console.log('Payment OK:', payment._id);

        console.log('All YOUR modules are working correctly.');
    } catch (error) {
        console.error('Test Failed:', error);
    }
}
runTests();
