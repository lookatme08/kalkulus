let display = document.getElementById('display');

// Menambahkan angka atau operator ke layar
function appendToDisplay(input) {
    display.value += input;
}

// Menghapus seluruh layar
function clearDisplay() {
    display.value = "";
}

// Menghapus satu karakter terakhir
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Melakukan perhitungan otomatis
function calculate() {
    try {
        // eval() menghitung string matematika seperti "2+2" menjadi 4
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}