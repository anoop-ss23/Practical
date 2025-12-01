let showBtn = document.getElementById("showBtn");
let popup = document.getElementById("popup");
let closeBtn = document.getElementById("closeBtn");

showBtn.onclick = function () {
    popup.style.display = "block";
}

closeBtn.onclick = function () {
    popup.style.display = "none";
}

