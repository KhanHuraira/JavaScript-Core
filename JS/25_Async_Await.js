function getData(data){

    return new Promise((resolve, reject) => {

        console.log("getting", data, "....");

        setTimeout(() => {

            console.log(data);

            resolve();

        }, 4000);

    });

}

async function fetchDataWithAsyncAwait(params) {
    await getData("data1");
    await getData("data2");
    await getData("data3");
}

function fetchData(){
    getData("data1");
    getData("data2");
    getData("data3");
}