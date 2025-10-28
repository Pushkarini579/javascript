let a =5;
let b =2;
console.log("a+b=",a+b);
console.log("a-b=",a-b);
console.log("a*b=",a*b);
console.log("a/b=",a/b);
console.log("a%b=",a%b);
console.log("a**b=",a**b);
console.log('a=',++a);
console.log('a=',--a);
console.log('a=',a++);
console.log('a=',a--);
a=3;
console.log('a=', a+=4);
console.log('a=', a-=4);
console.log('a=', a*=4);
console.log('a=', a/=4);
console.log('a=', a%=4);
console.log('a=', a**=4);
a=4;
b=5;
console.log("a==b",a==b);
console.log("a!=b",a!=b);
console.log("a===b",a===b);
console.log("a!==b",a!==b);
console.log("a>b",a>b);
console.log("a<b",a<b);
console.log("a>=b",a>=b);
console.log("a<=b",a<=b);
let age =17;
if (age>=18){
    console.log("Eligible to vote");
}
else{
  
    console.log("Not eligible to vote");
}
age =25;
age>=18 ? console.log("Eligible to vote") : console.log("Not eligible to vote");
let num=prompt(' enter a number:');
if ( num%5==0){
    console.log("Divisible by 5");
} 
else{
    console.log("Not divisible by 5");
}