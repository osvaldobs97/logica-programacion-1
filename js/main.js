const num1 = document.getElementById("numero1");
const num2 = document.getElementById("numero2");
const num3 = document.getElementById("numero3");
const btn1 = document.getElementById("btn1");

btn1.addEventListener("click", function (event) {
    event.preventDefault();

    let numero1 = Number(num1.value);
    let numero2 = Number(num2.value);
    let numero3 = Number(num3.value);

    let lista = [numero1, numero2, numero3];
    lista.sort((a, b) => a - b);
    console.log("Ordenados de menor a mayor:", lista);

    lista.sort((a, b) => b - a);
    console.log("Ordenados de mayor a menor:", lista);


if (numero1 > numero2 && numero1 > numero3) {
    console.log(`El ${numero1} es mayor`);
} else if (numero2 > numero1 && numero2 > numero3) {
    console.log(`El ${numero2} es mayor`);
} else if (numero3 > numero1 && numero3 > numero2) {
    console.log(`El ${numero3}es mayor`);
} else {
    console.log("Tenemos números iguales");
}
});
