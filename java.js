let nameinput = document.getElementById("name");
let cardinput = document.getElementById("card");
let birthinput = document.getElementById("birth");
let passinput = document.getElementById("pass");
let btninput = document.getElementById("btn");
btninput.disabled = true


nameinput.addEventListener("input", checkFields);
birthinput.addEventListener("input", checkFields);
cardinput.addEventListener("input", checkFields);
passinput.addEventListener("input", checkFields);

function checkFields() {
let name = nameinput.value;
let card = cardinput.value;
let birth = birthinput.value;
let pass = passinput.value;

if (name === "" || birth === "" || card === "" || pass === "") {
    btninput.disabled = true;
} else {
    btninput.disabled = false
}}
btninput.addEventListener("click", function(event) {
    event.preventDefault();
    let name = nameinput.value;
    let card = cardinput.value;
    let birth = birthinput.value;
    let pass = passinput.value;

alert(`
    name: ${name}
    card: ${card}
    birth: ${birth}
    pass: ${pass}
    `);


    nameinput.value = "";
    birthinput.value = "";
    cardinput.value = "";
    passinput.value = "";
    btninput.disabled = true;
});