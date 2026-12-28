// Run against a local demo server. These requests create one sample order.
const test = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');

const origin = 'http://localhost:' + (process.env.TEST_PORT || 3000);
const item = { id: 'bpc-157', size: '5 mg', quantity: 2, price: 1 };
const request = {
  key: randomUUID(), items: [item], total: 1, paid: true, confirmed: true,
  customer: {
    name: 'Demo Tester', email: 'test@example.invalid', phone: '9000000000',
    address: 'Test building', city: 'Mumbai', state: 'Maharashtra', pin: '400001',
  },
};

async function submit(changes = {}) {
  return fetch(origin + '/api/orders', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...request, ...changes }),
  });
}

test('rejects invalid cart and contact fields before creating orders', async () => {
  for (const items of [[], [item,item], [{...item,id:'unknown'}], [{...item,size:'invalid'}],
    ...[0, -1, 1.5, 100, '2'].map(quantity => [{...item,quantity}])]) {
    assert.equal((await submit({items})).status, 400);
  }
  assert.equal((await submit({confirmed:false})).status, 422);
  const invalid = await submit({customer:{email:'bad',phone:'1',pin:'test'}});
  assert.equal(invalid.status, 422);
  assert.deepEqual(Object.keys((await invalid.json()).errors).sort(), Object.keys(request.customer).sort());
});

test('server prices, unpaid status, concurrent retries and private confirmation', async () => {
  const responses = await Promise.all([submit(), submit()]);
  for (const response of responses) assert.equal(response.status, 200);
  const [a,b] = await Promise.all(responses.map(r => r.json()));
  assert.equal(a.reference,b.reference);
  assert.equal(a.summary.total,20000);
  assert.equal(a.summary.count,2);
  assert.deepEqual(a.payment, {mode:'demo',status:'unpaid'});
  assert.equal((await submit({items:[{...item,quantity:3}]})).status,409);
  const cookie = responses[0].headers.get('set-cookie').split(';')[0];
  const url = origin + '/checkout/confirmation';
  const receipt = await (await fetch(url,{headers:{cookie}})).text();
  assert.ok(receipt.includes(a.reference));
  assert.ok(!receipt.includes(request.customer.email));
  assert.ok(!(await (await fetch(url)).text()).includes(a.reference));
});
