function fun(){
    console.log("it is fun() function");
}

// Normal function
function sum(a, b){
    return a+b;
}

// Arrow function
const arrowSum = (a, b) => {
    console.log(a+b);
}

const printHello = () => console.log("Hello");

//------------------------------------------------------------- Question

function returnVowelCount(s){
    count = 0;
    let newString = s.toLowerCase();
    for (const key of newString) {
        if(key === 'a' ||key === 'e' ||key === 'i' ||key === 'o' ||key === 'u'){
            count++;
            console.log(key);
        }
    }
    return count;
}

const returnVowelCountArrowFun = (s) => {
    count = 0;
    let newString = s.toLowerCase();
    for (const key of newString) {
        if(key === 'a' ||key === 'e' ||key === 'i' ||key === 'o' ||key === 'u'){
            count++;
            console.log(key);
        }
    }
    return count;
}