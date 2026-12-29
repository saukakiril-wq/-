const greetingForm = document.getElementById("greetingForm");

const momNameInput = document.getElementById("momName");

const dadNameInput = document.getElementById("dadName");

const greetingText = document.getElementById("greeting");

greetingForm.addEventListener("submit", function(event) {

event.preventDefault();

const momName = momNameInput.value.trim();

const dadName = dadNameInput.value.trim();

let family = [];

if (momName) {

family.push("мамо " + momName);

} else {

family.push("мамо");

}

if (dadName) {

family.push("тату " + dadName);

} else {

family.push("тату");

}
});











































