let a=Math.random(1,100);
console.log(a);
let b;
let c=0;
let score;
while(a!=b){
    b=Number(prompt("guess the number between 1 and 100"));
    if(b<a){
        alert("too low, try again!");
    } 
    else if(b>a){
        alert("too high, try again!");
    }
    c++;

}
alert("Congratulations! You guessed the number!");
score=100-c;
alert(`your score is ${score}`);