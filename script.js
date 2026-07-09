// ===============================
// SMART BILLING SYSTEM
// script.js - Part 1
// ===============================

// Elements
const tbody = document.getElementById("tbody");
const addRowBtn = document.getElementById("addRow");

const subtotalEl = document.getElementById("subtotal");
const discountEl = document.getElementById("discountTotal");
const gstEl = document.getElementById("gstTotal");
const grandTotalEl = document.getElementById("grandTotal");
const roundOffEl = document.getElementById("roundOff");
const netPayableEl = document.getElementById("netPayable");

const paidAmount = document.getElementById("paidAmount");
const dueAmount = document.getElementById("dueAmount");

// ===============================
// Invoice Number
// ===============================

let invoiceNumber =
    Number(localStorage.getItem("invoiceNumber")) || 1001;

document.getElementById("invoiceNo").value =
    "INV-" + invoiceNumber;

// ===============================
// Date & Time
// ===============================

const now = new Date();

document.getElementById("date").value =
    now.toISOString().split("T")[0];

document.getElementById("time").value =
    now.toTimeString().slice(0, 5);

// ===============================
// Add Product Row
// ===============================

addRowBtn.addEventListener("click", addRow);

function addRow() {

    const row = document.createElement("tr");

    row.innerHTML = `

<td>
<input list="products" class="product">
</td>

<td>
<select>
<option>Grocery</option>
<option>Food</option>
<option>Beverage</option>
<option>Household</option>
<option>Other</option>
</select>
</td>

<td>
<input type="number" class="qty" value="1" min="1">
</td>

<td>
<input type="number" class="price" value="0" min="0">
</td>

<td>
<select class="discount">
<option>0</option>
<option>5</option>
<option>10</option>
<option>15</option>
<option>20</option>
<option>25</option>
</select>
</td>

<td>
<select class="gst">
<option>0</option>
<option>5</option>
<option>12</option>
<option>18</option>
<option>28</option>
</select>
</td>

<td class="total">₹0.00</td>

<td>
<button class="delete">
🗑
</button>
</td>

`;

    tbody.appendChild(row);

    attachEvents(row);

    calculateTotals();
}

// ===============================
// Attach Events
// ===============================

function attachEvents(row) {

    row.querySelectorAll("input,select").forEach(element => {

        element.addEventListener("input", calculateTotals);

        element.addEventListener("change", calculateTotals);

    });

    row.querySelector(".delete")
        .addEventListener("click", () => {

            if (tbody.rows.length > 1) {

                row.remove();

                calculateTotals();

            }

        });

}

// Attach first row
attachEvents(tbody.rows[0]);

// ===============================
// Calculate
// ===============================

function calculateTotals() {

    let subtotal = 0;

    let discount = 0;

    let gst = 0;

    [...tbody.rows].forEach(row => {

        const qty =
            Number(row.querySelector(".qty").value) || 0;

        const price =
            Number(row.querySelector(".price").value) || 0;

        const dis =
            Number(row.querySelector(".discount").value) || 0;

        const tax =
            Number(row.querySelector(".gst").value) || 0;

        const amount = qty * price;

        const disAmount = amount * dis / 100;

        const taxable = amount - disAmount;

        const gstAmount = taxable * tax / 100;

        const total = taxable + gstAmount;

        subtotal += amount;

        discount += disAmount;

        gst += gstAmount;

        row.querySelector(".total").textContent =
            "₹" + total.toFixed(2);

    });

    const grand = subtotal - discount + gst;

    const net = Math.round(grand);

    subtotalEl.textContent = "₹" + subtotal.toFixed(2);

    discountEl.textContent = "₹" + discount.toFixed(2);

    gstEl.textContent = "₹" + gst.toFixed(2);

    grandTotalEl.textContent = "₹" + grand.toFixed(2);

    roundOffEl.textContent =
        "₹" + (net - grand).toFixed(2);

    netPayableEl.textContent =
        "₹" + net.toFixed(2);

    updateDueAmount();
}

// ===============================
// Due Amount
// ===============================

paidAmount.addEventListener("input", updateDueAmount);

function updateDueAmount() {

    const payable = Number(
        netPayableEl.textContent.replace("₹", "")
    ) || 0;

    const paid =
        Number(paidAmount.value) || 0;

    const due = payable - paid;

    dueAmount.value = due.toFixed(2);

}

// ===============================
// Initial Calculation
// ===============================

calculateTotals();