
const expenses = [
    { category: "ضيافة", count: 100, method: "إجمالي", total: 2000, note: "تم الدفع" },
    { category: "هدايا", count: 50, method: "للوحدة", unit: 30, note: "بانتظار الدفع" },
    { category: "إيجار", count: 1, method: "إجمالي", total: 3000, note: "مدفوع بالكامل" }
];

function calculateExpenses() {
    const tbody = document.querySelector("#expense-table tbody");
    const filterSelect = document.getElementById("category-filter");
    let totalExpense = 0;
    let categories = new Set();

    tbody.innerHTML = "";

    expenses.forEach(exp => {
        let total = exp.total || (exp.unit * exp.count);
        totalExpense += total;
        categories.add(exp.category);

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${exp.category}</td>
            <td>${exp.count}</td>
            <td>${exp.method}</td>
            <td>${exp.unit || (exp.total / exp.count).toFixed(2)}</td>
            <td>${total}</td>
            <td>${exp.note}</td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById("total-expense").textContent = totalExpense;
    document.getElementById("alert").textContent = totalExpense > 10000 ? "⚠️ تم تجاوز الميزانية المحددة!" : "";

    filterSelect.innerHTML = '<option value="">الكل</option>';
    categories.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        filterSelect.appendChild(option);
    });
}

function filterTable() {
    const selected = document.getElementById("category-filter").value;
    const rows = document.querySelectorAll("#expense-table tbody tr");
    rows.forEach(row => {
        row.style.display = selected === "" || row.cells[0].textContent === selected ? "" : "none";
    });
}

calculateExpenses();
