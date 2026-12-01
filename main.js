var qizil = document.getElementById('qizil');
var sariq = document.getElementById('sariq');
var yashil = document.getElementById('yashil');

var qizilBtn = document.getElementById('qizilBtn');
var sariqBtn = document.getElementById('sariqBtn');
var yashilBtn = document.getElementById('yashilBtn');

qizilBtn.onclick = function () {
    qizil.style.backgroundColor = "red";
    sariq.style.backgroundColor = "gray";
    yashil.style.backgroundColor = "gray";
};

sariqBtn.onclick = function () {
    qizil.style.backgroundColor = "gray";
    sariq.style.backgroundColor = "yellow";
    yashil.style.backgroundColor = "gray";
};

yashilBtn.onclick = function () {
    qizil.style.backgroundColor = "gray";
    sariq.style.backgroundColor = "gray";
    yashil.style.backgroundColor = "green";
};
