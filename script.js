var button = document.getElementById('change-color-btn');
var box = document.getElementById('color-box');


function getRandomColor(){
    var catalogue = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"]
    var str = '#'

    for (var i = 0; i < 6; i++) {
    str = str + catalogue[Math.floor(Math.random() * catalogue.length)]
    }

    return str
}

button.addEventListener('click',function(){
    box.style.backgroundColor = getRandomColor()
})