// const str= "javaScript"

// let count=0

// for(i=0;i<str.length;i++){
//     if("aeiou".includes(str[i])){
//         count++
//     }
// }

// console.log(count);


class Vowels{
    vowels ="aeiou";
    vowelsData="";
    count=0
    checkVowels(str){
        for(let i=0;i<str.length;i++){
            if(this.vowels.includes(str[i])){
                 this.vowelsData=this.vowelsData+str[i]
                 this.count++
                }
            }
            console.log(this.vowelsData);
    }
}
const data= new Vowels()
data.checkVowels("hello")
console.log(data.count);
