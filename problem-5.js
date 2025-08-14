function resultReport(marks){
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

 console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log(resultReport([]))
console.log(resultReport(100))