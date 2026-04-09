const arr=[1,3,3,5,4,6,6,7,3,2]

let result=[]
for(i=0;i<arr.length;i++){
    let flag=false
    for(j=0;j<result.length;j++){
        if(arr[i]===result[j]){
            flag=true
            break
        }
    }
    if(flag=== false){
        result.push(arr[i])
    }
}
console.log(result);
