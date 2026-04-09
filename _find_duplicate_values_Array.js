const arr= [1,4,3,3,5,6,7,4,2]

let dupList=[]
let result=[]
for(let i=0; i<arr.length; i++){
    let flag=false
    for(let j=i+1;j<arr.length;j++){
        if(arr[i] === arr[j]){
            dupList.push(arr[i])
            flag =true
            break
        }
    }
    if(flag=== false){
        result.push(arr[i])
    }
}

console.log("dupList--->",dupList);
console.log("unique--->",result.sort((a,b)=>a-b));
