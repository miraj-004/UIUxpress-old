# Oral defense · use the running program and source together

Choose a question in your own area. Predict the outcome, show the code, then run the example. These are practice answers about the baseline, not personal contribution claims.

## Application shell

**Why does index.html look like CSS?** The standalone page embeds its stylesheet, images and scripts. The Vite pre-transform in vite.config.js uses app.html as the source entry. It contains the root element and loads src/main.jsx. React mounts App under MotionConfig at the bottom of main.jsx. Show the header at lines 283–339, mobile bar at 435–460 and src/styles.css for layout.

**How do tabs share an order while showing different roles?** The role and selected shop use sessionStorage. The main data object uses localStorage under uiu-express-v1. change writes a fresh modified object and updates the current React state. Other tabs on the same origin listen for storage events. Two simultaneous writes can still overwrite one another. There is no cross-device synchronization or server lock.

**How was AI steered?** Use a documented example. The user requested free campus canteen delivery after a previous flat fee. Read the actual prompt, compare feeFor with rewardFor, and show the failed pricing check in a temporary copy. Then discuss your own later changes separately.

## Anik · proposed shared components and reports

**Why do sales and total receipts differ?** Reports filters by role, date and report type. The completed rows contribute total minus the fee to sales. A delivered BDT 170 total with a BDT 20 fee contributes BDT 150 to sales. Unfinished rows can appear in the table but contribute zero sales. Pickup can be completed without a runner credit.

**How can you check the export?** Use a known date and shop. Compare the same order token and sales in the filtered UI and PDF. Reports builds rows and metrics once. pdf passes them to jsPDF and AutoTable. Check a second page and a zero-result filter manually.

## Imon · proposed shop dashboard

**What does sold out change?** Management stores a nonzero count in previous and sets stock to zero. Restock uses previous or one. The available function checks stock and the preorder deadline. place performs another stock check when the order is submitted.

**Can the kitchen reject an accepted order?** The rejection branch permits the owner to reject only a Placed order. It restores stock, refunds a wallet payment and marks the order closed. A second rejection fails. Demonstrate tests/orders.mjs.

## Faysal · proposed runner dashboard

**How does route matching work?** Orders awards a point for a matching destination zone and another for matching origin. It sorts by score. The campus planner independently chooses the lowest estimated travel time using weighted links. The two calculations answer different questions.

**Is the moving pin real GPS?** deliveryState uses elapsed time and estimated route seconds. The embedded map uses approximate pins. A normal order remains Awaiting handoff at full progress until its assigned runner confirms. The guest playback uses a separate 23-second demonstration and leaves saved orders untouched.

## Mirajul · proposed marketplace and checkout

**Why validate twice?** add checks the current quantity and shop. Between adding and submitting, the price or stock may change. place compares the snapshot price with the current price and rechecks availability. Changing a menu price after an order is saved does not rewrite its receipt.

**What happens on error?** values prevents native form submission. Checkout checks the role and slot before calling change. change calls the operation on a freshly loaded object and only persists it on success. On a thrown error it shows a message and returns false. Checkout opens an order ticket only after success.

## Kamini · proposed admin dashboard

**How does approval avoid creating a second shop?** The approval handler checks that the application is still Pending before changing it. A successful shop-owner application receives a shop ID and creates a new shop. Runner approval changes the demo application state. It does not provision production credentials.

**How does a ticket update reach the student?** Tickets writes the selected status and response to the complaint record and calls notify. Changing the role changes which controls are displayed. A production API would have to verify the caller’s permissions for each operation.

## Final presentation boundary

For the final product, move validation and permissions to authenticated endpoints. Reserve inventory, assign runners, update balances and write ledger entries within database transactions. Enforce single completion and reward uniqueness there. Use an event stream for cross-device updates and obtain consent for location data. These are future design decisions.
