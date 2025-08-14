 function onlycharacter(str){
    if(typeof str !=="string"){
        console.log('Invalid');
        return;
    }else {
        const out = str.toUpperCase().replace(/\s+/g,"");
        return console.log(out);
    }
    
 }

 onlycharacter(true)