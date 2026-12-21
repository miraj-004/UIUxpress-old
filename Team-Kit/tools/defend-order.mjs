// Run "node tools/defend-order.mjs" in the project root, after copying
// this file into tools/. Uses a fresh in-memory fixture. No browser writes.
import assert from "node:assert/strict";
import { seed, owner, runner } from "../src/data.js";
import { bootstrap, place, transition } from "../src/orders.js";
import { feeFor } from "../src/pricing.js";
import { deliveryState, tripFor } from "../src/delivery.js";

const db = bootstrap(seed);
const item = db.items.find(i => i.shop === 0 && i.name === "Chicken Biryani");
assert.ok(item, "Missing demo menu item");
const initialStock = item.stock;
const initialBalance = db.balance;
db.cart = [{ id: item.id, qty: 1, price: item.price }];
const id = place(db, {
  destination: "Main Entrance", method: "Cash on delivery", slot: "ASAP"
});
const order = db.orders.find(o => o.id === id);
assert.equal(order.fee, 0);
assert.equal(order.total, 150);
assert.equal(item.stock, initialStock - 1);
assert.equal(db.cart.length, 0);
assert.equal(db.balance, initialBalance);
console.log(id, item.name, "BDT", order.total, "Fee", order.fee, "Stock", item.stock);
assert.throws(() => transition(db, id, "Delivered", runner), /Order updated/);
for (const status of ["Accepted", "Preparing", "Ready"]) transition(db, id, status, owner);
for (const status of ["Assigned", "Picked Up", "On the Way"]) transition(db, id, status, runner);
const route = tripFor(order, db.shops);
const departure = order.history.at(-1)[1];
const estimate = deliveryState(order, departure + route.seconds * 1000, route);
assert.equal(estimate.progress, 1);
assert.equal(estimate.status, "Awaiting handoff");
assert.equal(estimate.done, false);
console.log(route.seconds, "estimated walk seconds. At the destination:", estimate.status);
transition(db, id, "Delivered", runner);
assert.throws(() => transition(db, id, "Delivered", runner), /already closed/);
const payments = db.ledger.filter(e => e.user === runner && e.title === id);
assert.deepEqual(payments.map(e => e.amount), [15]);
console.log("Runner credits", payments[0].amount, "Payments for this order", payments.length);
const fees = [0.8, 1, 1.1, 3.9, 4.8, 8].map(km => feeFor({km}));
console.log("Nearby fees for 0.8, 1, 1.1, 3.9, 4.8 and 8 km", fees.join(", "));
assert.deepEqual(fees, [5, 5, 10, 20, 25, 25]);
console.log("All checks passed. No stored orders changed.");
