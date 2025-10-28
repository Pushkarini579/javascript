function vowels(){
    let str=prompt("Enter a string:");
    let vowel=0;
    for (let i=0;i<str.length;i++){
        if (str[i]=="a" || str[i]=="e" || str[i]=="i" || str[i]=="o" || str[i]=="u"){
            console.log(str[i]);
            vowel++;

        }

    }
    console.log("Total number of vowels in the string is:",vowel);
}
vowels();
let arr=[1,2,3,4,5];
arr.forEach(val) =>{
    console.log(val);
}