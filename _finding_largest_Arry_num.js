const arr= [2,4,5,6,12,34,45,2,40]

let largest=[];
for(i=0;i<arr.length;i++){
    if(arr[i]> largest){
        largest=arr[i]
    }
}

console.log(largest);
