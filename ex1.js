// ex 01:
function ReverseString(ch){
    return ch.split("").reverse().join("");

}
console.log(ReverseString("hello everyone !"))


// ex 02:

function CountString(ch){
    return ch.length;
}
console.log(CountString( "hello"))


// ex 03:

function Capitalize(ch){          //hello my students
    let aux = ch.split(" ");       //aux=[hello,my,students]
    for (let i=0; i<aux.length; i++){
        let word= aux[i];
        aux[i]= word.charAt(0).toUpperCase()+word.slice(1);
    }
    return aux.join(" ");
}
console.log(Capitalize("hello my students"))

  // ex 04: 

function Maximum(tab){
    return Math.max(...tab);
}
console.log(Maximum([1, 7 ,90, 5]))

// ex 05:

function Somme(tab){
    let s=0;
    for(let i=0; i< tab.length; i++){
        s= s+ tab[i];

    }
    return s;
}
console.log(Somme([1, 7, 90, 5]))


// ex 06:

function filter(tab){
    let aux=[];
    for (let i = 0; i < tab.length; i++) {
        if (tab[i]> 10){
            aux.push(tab[i]);
        }

    }
    return aux;
}

function newfilter(arr){
    let t=arr.filter((el)=>el>=10);
    return t
}

console.log(newfilter([1, 7, 90, 5, 20,14, 74]))

// ex 07:

function factorial(f){
    let x=1;
    for(let i=1; i<=f; i++){
        x = x* i;
    }
    return x;
}

console.log(factorial(4))


// // ex 08:

function Premier(n){
    if (n<=1) 
        return false;
    for (let i= 2; i< n;i++){
        if (n%i ==0){
            return false;
        }
    }
    return true;
}

console.log(Premier(23))
console.log(Premier(9))

//  ex09:

function fibonacci(n) {
    var fib = [0, 1];
    for (var i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib;
}
console.log(fibonacci(6))// ex 01:
function ReverseString(ch){
    return ch.split("").reverse().join("");

}
console.log(ReverseString("hello everyone !"))


// ex 02:

function CountString(ch){
    return ch.length;
}
console.log(CountString( "hello"))


// ex 03:

function Capitalize(ch){          //hello my students
    let aux = ch.split(" ");       //aux=[hello,my,students]
    for (let i=0; i<aux.length; i++){
        let word= aux[i];
        aux[i]= word.charAt(0).toUpperCase()+word.slice(1);
    }
    return aux.join(" ");
}
console.log(Capitalize("hello my students"))

  // ex 04: 

function Maximum(tab){
    return Math.max(...tab);
}
console.log(Maximum([1, 7 ,90, 5]))

// ex 05:

function Somme(tab){
    let s=0;
    for(let i=0; i< tab.length; i++){
        s= s+ tab[i];

    }
    return s;
}
console.log(Somme([1, 7, 90, 5]))


// ex 06:

function filter(tab){
    let aux=[];
    for (let i = 0; i < tab.length; i++) {
        if (tab[i]> 10){
            aux.push(tab[i]);
        }

    }
    return aux;
}

function newfilter(arr){
    let t=arr.filter((el)=>el>=10);
    return t
}

console.log(newfilter([1, 7, 90, 5, 20,14, 74]))

// ex 07:

function factorial(f){
    let x=1;
    for(let i=1; i<=f; i++){
        x = x* i;
    }
    return x;
}

console.log(factorial(4))


// // ex 08:

function Premier(n){
    if (n<=1) 
        return false;
    for (let i= 2; i< n;i++){
        if (n%i ==0){
            return false;
        }
    }
    return true;
}

console.log(Premier(23))
console.log(Premier(9))

//  ex09:

function fibonacci(n) {
    var fib = [0, 1];
    for (var i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib;
}
console.log(fibonacci(6))