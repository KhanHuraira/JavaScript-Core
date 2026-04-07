function getData(data){

    return new Promise((resolve, reject) => {

        console.log("getting", data, "....");

        setTimeout(() => {

            resolve();

        }, 4000);

    });

}

getData("data1").then((res) => {

    console.log("data1 fetched successfully.");

    return getData("data2");

}).then((res) => {

    console.log("data2 fetched successfully.");

    return getData("data3");

}).then((res) => {

    console.log("data3 fetched successfully.");

});