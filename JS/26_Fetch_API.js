const url = "https://api.thecatapi.com/v1/images/0XYvRd7oD";

const getData = async () => {
    
    console.log("Fetching Data....");

    let res = await fetch(url);

    console.log(res);

    let data = await res.json();

    console.log(data);

    let body = document.querySelector("body");
    body.style.backgroundImage = "url(" + data.url +")";

}