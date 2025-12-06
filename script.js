
for (let i = 1; i <= 100; i++){
    //verifichiamo se i è multiplo di 3 e di 5
    if(i % 3 === 0 && i % 5 === 0){
        console.log(`FizzBuzz`);
    //verifichiamo se i è multiplo di 3
    }else if(i % 3 === 0){
        console.log(`Fizz`);
    //verifichiamo se i è multiplo di 5
    }else if(i % 5 === 0){
        console.log(`Buzz`);
    }else{
        console.log(i);
    }
}