const code = [0,1,2,3];

export function calculator(str){
    // check if string
    if(typeof str !== 'string'){
        throw new Error("input String!");
    }
    let input = str.trim();
    
    if(!/^\d+[+\-*/]\d+$/.test(str)){
        throw new Error("invalid String input")
    }

    let a, b,split, res;
    // check operand
    if(input.includes("*")){
        split = input.split("*");
        a = parseInt(split[0]);
        b = parseInt(split[1]);
        res = times(a,b);
    } else if(input.includes("/")){
        split = input.split("/");
        a = parseInt(split[0]);
        b = parseInt(split[1]);
        res = divide(a,b);
    } else if(input.includes("+")){
        split = input.split("+");
        a = parseInt(split[0]);
        b = parseInt(split[1]);
        res = add(a,b);
    } else if(input.includes("-")){
        split = input.split("-");
        a = parseInt(split[0]);
        b = parseInt(split[1]);
        res = subtract(a,b);
    }
    return res; 
}

const times = ((a,b) => {
    return a*b;
});

const divide = ( (a,b) => {
    // check denom is 0 
    if( b === 0) {
        throw new Error("denominator is 0!");
    }

    return a/b;
})

const add = ((a,b) => {
    return a + b;
});

const subtract = ((a,b) => {
    return a - b;
})