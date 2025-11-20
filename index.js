let input = document.querySelector("input");
let btn = document.querySelector(".btn");
let img = document.querySelector(".qrimg");

btn.addEventListener("click", () =>{
    let text = input.value.trim();
    
    if(text !== ""){
        let encoded = encodeURIComponent(text);
        img.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encoded}`;
    }else{
        alert("Please enter some text or URL");
    }
});
