document.body.style.background = "#3c3c3c";
document.body.style.color = "white";

document.body.childNodes[1].childNodes[1].innerText = "DOM";
document.body.childNodes[1].childNodes[3].innerText = "This is a practice for DOM. Dom stands for Document Object Model.";

// Selecors

console.log("By Id", document.getElementById("slide_id"));
console.log("By Class", document.getElementsByClassName("slide"));
console.log("By Query Selector", document.querySelector("div"));
console.log("By Query Selector All", document.querySelectorAll("div"));
console.log("By Query Selector #", document.querySelector("#slide_id"));
console.log("By Query Selector .", document.querySelector(".slide"));

// DOM Properties

console.log("tagName property", document.querySelector("div").tagName);
console.log("innerText property", document.querySelector("div").innerText);
console.log("innerHTML property", document.querySelector("div").innerHTML);
console.log("textContent property", document.querySelector("div").textContent);