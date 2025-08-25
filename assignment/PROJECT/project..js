function beforesubmit(){
    let outputdate = document.querySelector(".outputdate");
    let inputdate = document.querySelector(".inputdate");
   console.log("inputdate.value",inputdate.vale);

   let formattedDate= new Date("inputdate.value").toLocaleDateString("en-IN");
   outputdate.value = formattedDate;
   console.log("outputdate.value",outputdate.value);
}

