let data = JSON.parse(localStorage.getItem("data")) || [];
let chart;

function save() {
    localStorage.setItem("data", JSON.stringify(data));
}

function add() {
    let d = desc.value;
    let a = Number(amount.value);
    let t = type.value;

    if (!d || !a) return;

    data.push({ d, a, t });
    save();
    show("All");
}

function del(i) {
    data.splice(i, 1);
    save();
    show("All");
}

function show(filter) {
    list.innerHTML = "";
    let inc = 0, exp = 0;

    data.forEach((x, i) => {
        if (filter != "All" && x.t != filter) return;

        let li = document.createElement("li");
        li.className = x.t == "Income" ? "income" : "expense";
        li.innerHTML = `${x.d} - ₹${x.a} <button onclick="del(${i})">X</button>`;
        list.appendChild(li);

        if (x.t == "Income") inc += x.a;
        else exp += x.a;
    });

    incSpan.textContent = inc;
    expSpan.textContent = exp;
    bal.textContent = inc - exp;

    draw(inc, exp);
}

function draw(i, e) {
    if (chart) chart.destroy();
    chart = new Chart(chartCanvas, {
        type: "pie",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [i, e],
                backgroundColor: ["green", "red"]
            }]
        }
    });
}

window.onload = () => {
    window.desc = document.getElementById("desc");
    window.amount = document.getElementById("amount");
    window.type = document.getElementById("type");
    window.list = document.getElementById("list");
    window.incSpan = document.getElementById("inc");
    window.expSpan = document.getElementById("exp");
    window.bal = document.getElementById("bal");
    window.chartCanvas = document.getElementById("chart");
    show("All");
};
