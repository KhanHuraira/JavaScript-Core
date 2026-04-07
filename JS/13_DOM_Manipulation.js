// Attribute

    // getAttribute
    let div = document.querySelector("div").getAttribute("id");

    // setAttribute
    document.querySelector("div").setAttribute("id", "xyz");

    console.log(document.querySelector("div").getAttribute("class"));

    // style

    document.querySelector("body").style.backgroundColor = "#3c3c3c";

document.querySelector("h1").innerText = "Heading";
document.querySelector("p").innerText = "Para";

// New element creation

    let h3 = document.createElement("h3");
    h3.innerHTML = "<h3>It's a new element created using document.createElement();</h3>";

    document.querySelector("div").append(h3);
    document.querySelector("div").prepend(h3);
    document.querySelector("div").before(h3);
    document.querySelector("div").after(h3);

// Removing element

    h3.remove();