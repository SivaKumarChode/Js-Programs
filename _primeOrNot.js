const num=6

let prime=true;
for(i=2;i<num;i++){
    if(num%i==0){
        prime=false
    }
}
prime ? console.log("Prime"):console.log("not a Prime");

// a Number Which is divisible by 1 or itself is call as the prime number...
