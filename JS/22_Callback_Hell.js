function getData(dataId, fun){
    setTimeout(() => {
        console.log("Data", dataId);
        if(fun) fun();
    }, 2000);
}

getData(1, () => {
    getData(2, () => {
        getData(3);
    });
});