const num= 10

let a=0;
let b = 1;
console.log(a);
console.log(b);

for (let i=0;i<num;i++){
    let c=a+b
    a=b
    b=c
    console.log("fibonacci",c); 
}

