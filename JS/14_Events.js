let h1 = document.querySelector("h1");

// h1.onmouseover = (evnt) => {
//     console.log("onmouseover on heading event handled in JavaScript");
//     console.log(evnt.type);
//     console.log(evnt.target);
// }

h1.addEventListener("mouseover", (evnt) => {
    console.log("onmouseover on heading event handled in JavaScript");
    console.log(evnt.type);
    console.log(evnt.target);
});

let btn = document.querySelector("button");

// btn.onclick = () => {
//     console.log("onclick on button event handled in JavaScript");
// }
// btn.ondblclick = () => {
//     console.log("ondblclick on button event handled in JavaScript");
// }