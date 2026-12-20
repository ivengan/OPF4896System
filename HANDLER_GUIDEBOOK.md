# OPF4896System — New Handler Step-by-Step Guidebook

Welcome to **OPF4896System**! This guidebook walks new handlers (workers/staff) through logging in, navigating the Worker Dashboard, and completing daily operations step by step.

---

## 1. Before You Start (Device & Display Setup)

- **Landscape Mode Required:** The Worker Dashboard (`worker_dashboard.html`) is designed for **landscape orientation** (horizontal screen). If your tablet or phone is held vertically, a *"Please Rotate Your Device"* overlay will appear—simply rotate your device horizontally to continue.
- **PWA / App Mode:** You can install the system as an app on your device if prompted, or open it directly in your browser.

---

## 2. Logging In (`index.html`)

1. Open the system login page (`index.html`).
2. Enter your **11-digit Phone Number** (e.g., `01xxxxxxxxx`) in the **Phone Number** field.
3. Tap **LOGIN**.
4. Choose your login method in the **Choose Login Method** popup:
   - **Biometric Login** (if enabled on your device).
   - **Use Password**: Enter your password in the **Enter Password** popup and tap **Login**.
5. Once verified, you will be automatically directed to the **Worker Panel** (`worker_dashboard.html`).

> **Note:** If you see *"Unregistered Phone Number"*, contact your Administrator to register your account.

---

## 3. Navigating the Worker Panel (`worker_dashboard.html`)

On the left side of the screen is the **Worker Panel** sidebar. Tap any button to open that module on the right:

1. **Order 下订单** (`order.html`) — Submit new staff/customer orders.
2. **Delivery Order (D/O)** (`d_o.html`) — Review, preview, print D/O, and mark departures.
3. **Broiler Dispatch 出鸡** (`broiler_dsptch.html`) — Dispatch whole/sliced broiler chickens.
4. **Parts Dispatch 出冷冻** (`parts_dsptch.html`) — Dispatch frozen chicken parts.
5. **Parts Lembik 出新鲜** (`parts_lembik.html`) — Dispatch fresh/chilled chicken parts.
6. **Broiler Record 记录来鸡** (`broiler_rcd.html`) — Record incoming live broilers (Production).
7. **Stock In 记录进货** (`stock_in.html`) — Record incoming stock/inventory (Production).
8. **Logout** — Red button at the bottom of the sidebar to sign out when your shift ends.

> **Tip (Arrange Mode):** You can customize the order of the menu buttons if needed—when Arrange Mode is active, buttons shake and can be dragged into your preferred order.

---

## 4. Daily Operations: Step-by-Step

### A. Taking & Submitting an Order (`Order 下订单`)
1. Open **Order 下订单** from the sidebar.
2. Select the customer and fill in the order details.
3. Add **Broiler / Slices** items (Section 3) as requested.
4. Add **Parts** items (Section 4) by tapping **Add Part** and entering quantities/weights.
5. Review the **Confirm Order** summary and submit.

---

### B. Recording Incoming Live Broilers (`Broiler Record 记录来鸡`)
Use this when live broiler deliveries arrive at production:
1. Open **Broiler Record 记录来鸡**.
2. Enter the incoming live broiler batch details (weights, counts, supplier/source as configured).
3. Save/submit the record.
4. *(If a **"Settings Required"** prompt appears, notify your Administrator to configure the required settings first.)*

---

### C. Recording Stock In (`Stock In 记录进货`)
Use this when new stock/parts enter production inventory:
1. Open **Stock In 记录进货**.
2. Select the category/sub-category (or tap **+ Add New Sub-category** if a new one is needed).
3. Enter the stock quantities/weights and save.

---

### D. Dispatching Broilers (`Broiler Dispatch 出鸡`)
1. Open **Broiler Dispatch 出鸡**.
2. **Select Customer** from the list of active orders.
3. Tap **Add to Dispatch** to record dispatched quantities/weights.
4. **Common Actions & Prompts:**
   - **Edit Dispatch (Deduct):** Adjust or deduct dispatched amounts if needed.
   - **Edit Customer Order / Edit Item Remark:** Update order quantities or add item remarks.
   - **Assign Item?:** Confirm item assignment when prompted.
   - **Insufficient Ayam Lama:** If older stock (*Ayam Lama*) is insufficient, follow the on-screen prompt to resolve or adjust.
   - **Staff Verification:** Complete staff verification when required to finalize the dispatch.

---

### E. Dispatching Frozen Parts (`Parts Dispatch 出冷冻`)
1. Open **Parts Dispatch 出冷冻**.
2. Select the customer order.
3. Tap **Add Parts Dispatch** and enter the frozen parts quantities/weights.
4. Use **Edit Dispatch**, **Edit Customer Order**, **Edit Item Remark**, or **Re-assign Stock Type** if adjustments are needed.
5. Complete **Staff Verification** when prompted.

---

### F. Dispatching Fresh Parts (`Parts Lembik 出新鲜`)
1. Open **Parts Lembik 出新鲜**.
2. Select the customer order.
3. Tap **Add Parts Dispatch** and enter the fresh (*Lembik*) parts quantities/weights.
4. Use **Edit Dispatch**, **Edit Customer Order**, **Edit Item Remark**, or **Re-assign Stock Type** as needed.
5. Complete **Staff Verification** when prompted.

---

### G. Printing Delivery Orders & Departure (`Delivery Order (D/O)`)
1. Open **Delivery Order (D/O)** from the sidebar.
2. Locate the customer/order ready for delivery.
3. Open the D/O preview (**Delivery Order**).
4. Verify the company details, items, and quantities on the preview.
5. Tap **Print D/O & Depart** (or **Print** from the preview) to print the physical D/O slip and mark the delivery as departed.

---

## 5. End of Shift

1. Double-check that all dispatches have completed **Staff Verification** and all **D/O**s for departed vehicles are printed.
2. Tap the red **Logout** button at the bottom of the **Worker Panel** sidebar.
