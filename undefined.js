** start of script.js **

function avalancheRisk(snowDepth, slope) {

  let s="";
  if(slope=="Gentle"){
      s="Safe";
      
  }else if(slope=="Steep"){
    if(snowDepth=="Shallow"){
      s="Safe"
    }else{
      s="Risky"
    }

      
  }else if (slope=="Very Steep"){

    if(snowDepth=="Shallow"){
      s="Safe"
    }else{
      s="Risky"
    }
  }

  return s;
}

** end of script.js **

