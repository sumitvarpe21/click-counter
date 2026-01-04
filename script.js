let button = document.getElementById("btn");
let countText = document.getElementById("count");

let count = 10;

button.onclick = function () {
    count++;
    countText.innerText = count;
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    document.body.style.backgroundColor =
        "rgb(" + r + "," + g + "," + b + ")";
};
