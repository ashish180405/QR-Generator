const api_url = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=";
const input = document.getElementById("input")
const img = document.getElementById("image");
const imgBox = document.querySelector('.imgBox');

function QRgen(){
    if(input.value.length > 0){
        img.src = `${api_url} + ${input.value}`;
        imgBox.classList.add("showImg");
    }else{
        input.classList.add("error");
        setTimeout(()=>{
            input.classList.remove("error");
        },1000)
    }
}