console.log("Creating new Promise.")

let promise = new Promise((resolve, reject) => {
    console.log("Promise created.");
    console.log("Delivery initiated for the product.");
    console.log("Promise is in pending state, Item yet to be delivered.");

    //resolve("Item deliverd.");
    reject("Product delivery is canceled due to some reason.")
});

promise.then((res) => {
    console.log(res, "Promise is in resolve state");
});

promise.catch((err) => {
    console.log(err, "Promise is in reject state");
});