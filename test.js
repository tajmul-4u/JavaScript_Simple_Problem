//Problem :1
 function totalFine( fare ) {
     if(!isNaN (fare) && fare!==0 && fare > 0){
         const fine = fare +(fare*20)/100+30;
         return fine;
    }
    else{
        return 'Invalid';

    }
}
 
//Problem:2

function  onlyCharacter( str ) {
           if(typeof str !=="string"){
        return 'Invalid';
    }else {
        const out = str.toUpperCase().replace(/\s+/g,"");
        return out;
    }
}


//Problem:3

function  bestTeam( player1, player2 ) {
    const score1=player1.foul+player1.cardY+player1.cardR;
     const score2=player2.foul+player2.cardY+player2.cardR;
     if(score1<score2){
        return player1.name;
     }
     else if(score1>score2){
        return player2.name;
     }
     else if(score1===score2){
        return "Tie";
     }
     else if(typeof player1 !=='object' || typeof player2 !=='object')
     {
        return "Invalid";
     }
}


// Problem:4


function  isSame(arr1 , arr2 ) {
          if(Array.isArray(arr1) && Array.isArray(arr2)){
        if(arr1.length !== arr2.length){
            return false;
        }
        for(let i = 0;i<arr1.length;i++){
            if(arr1[i] !== arr2[i])
                return false;
        }
        return true;

    }
    else{
        return "Invalid";
    }
}


//Problem:5

function  resultReport( marks ) {
          if(Array.isArray(marks)){
        let sumMarks=0;
        for(const number of marks){
            sumMarks = sumMarks + number;
        }
        const arrLen = marks.length;
        if(arrLen === 0){
            average = 0;
        }
        else{
            average = Math.round(sumMarks/arrLen);
        }
        
        let counPass = 0;
        let counFail = 0;
        for(let i = 0; i<marks.length; i++){
            if(marks[i]>=40){
                counPass++; 
            }
            else{
                counFail++;
            }
        }

         
    student ={
        finalScore:average,
        pass:counPass,
        fail:counFail
    }
    return student;

    }
    else{
        return 'Invalid';
    }  
}


 