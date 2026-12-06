function append(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function result() {
    let x = document.getElementById("display").value;
    document.getElementById("display").value = eval(x);
}