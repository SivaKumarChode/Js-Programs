

const palindrome=(str)=>{
    let rev="";
    for(i=str.length-1;i>=0;i--){
        rev=rev+str[i];
    }
    if(rev===str){
        return "palindrome"
    }
    else{
        return "not a palindrome"
    }
}

console.log(palindrome("mom"));
