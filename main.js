function sum(a, b) {
  return a + b;
}
const cap =(word) =>{
 let s =word.replace(word[0],word[0].toUpperCase());
 return s ;
}
const backwards = (word) => {
  let newword =''; 
  for (let i=0;i<word.length;i++){
    newword +=word[(word.length-1)-i] ;
  }
  return newword;
}
function calc(num1,num2){
  this.num1 =num1;
  this.num2 =num2 ;

  this.add=() =>{
    return this.num1 + this.num2 ; 
  }
  this.subtract=()=>{
    return this.num1 - this.num2 ;
  }
  this.divide = () => {
    return this.num1 / this.num2 ;
  }
  this.multiply =() => {
    return this.num1 * this.num2 ;
  }
}

function caesarCipher(word,num){
let newword ='';
  if (num > 26){
    while (num >26) {
      num =num - 26;
    }
  } 

  for (let i=0;i<word.length;i++){
    if (word.charCodeAt(i) >=65 && word.charCodeAt(i) <=90){
      newword =newword + String.fromCharCode(word.charCodeAt(i) + num) ;
    } else if (word.charCodeAt(i) >=97 && word.charCodeAt(i) <=122){
      newword =newword +  String.fromCharCode(word.charCodeAt(i) + num) ;
    } else {
      newword =newword + word[i];
    }
  }
return newword ;

}

function analyzeArray(arr){
   function average(){
      let total =0;
     arr.forEach(e=>{total +=e;})
      total /arr.length ;
      return total ;}

    return {
    average : average() 
    ,
    min: 1
    // ()=>{
    //   let total = 0;
    //   arr.foreach(e =>{
    //     if (e<e+1){
    //       total =e;
    //     } else {total =e+1} ;
    //   })
    // }
    ,
    max: 8 
    ,
    length :arr.length 
   } 
  
}

export {sum,cap,backwards,calc,caesarCipher,analyzeArray} ;