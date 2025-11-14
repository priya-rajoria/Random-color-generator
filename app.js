const getColor = () => {
    const randomNumber = Math.floor(Math.random()* 16777215);
    const randomCode = "#" +randomNumber.toString(16);
     document.body.style.background = randomCode;
    // console.log(randomNumber,randomCode);
    document.getElementById("color-code").innerText = randomCode;

    navigator.clipboard.writeText(randomCode)
}
// event call
document.getElementById("btn").addEventListener(
    "click",
    getColor
)
//inital call
getColor();