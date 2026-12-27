// 1. grab the glass from the page
const stage = document.querySelector(".stage");
const glass = document.querySelector('.magnifying-glass');
const froggos = document.querySelectorAll(".object");


// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;


// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if(event.key !== 'ArrowUp' && event.key !== 'ArrowDown' && event.key !== 'ArrowLeft' && event.key !== 'ArrowRight'){
        return;
    }

    // b. update: change x and y
    const step = 10;

    if (event.key === 'ArrowUp') y -= step;
    if(event.key === 'ArrowDown') y += step;
    if(event.key === 'ArrowLeft') x -= step;
    if(event.key === 'ArrowRight') x += step;

    // c. limit: don't let them leave the desk
    const maxX = 700 - 100;
    const maxY = 400 - 100;

    if (x < 0) x = 0;
    if(x > maxX) x = maxX;
    if(y < 0) y = 0;
    if (y > maxY) y = maxY;

    // d. move: put the glass at the new position
    glass.style.left = x - 10 + 'px';
    glass.style.top = y - 10 + 'px';
    
    stage.className = "stage";

    for(const frog of froggos){
        if (x === frog.offsetLeft && y === frog.offsetTop){
            frog.classList.add("big");
            stage.classList.add("open-" + frog.id);
        } else{
            frog.classList.remove("big");
        }
    }
};
