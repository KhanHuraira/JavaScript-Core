const sum = (a, b) => {
    return a+b;
}

function sumCallBack(a, b, fun){
    console.log(fun(a,b));
}

sumCallBack(10, 20, sum);