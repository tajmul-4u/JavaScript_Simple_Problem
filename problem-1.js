function totalFine(fare) {
    if(!isNaN (fare) && fare!==0 && fare > 0){
         const fine = fare +(fare*20)/100+30;
         return fine;
    }
    else{
        return 'Invalid';

    }
   
}
console.log(totalFine(50));