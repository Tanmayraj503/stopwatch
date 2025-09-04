let time = document.querySelector('.time');
let [hours, minutes, seconds] = [0, 0, 0];
let interval = null;

function tick(){
    seconds++;
    if(seconds == 60){
        minutes++;
        seconds = 0;
        if(minutes == 60){
            hours++;
            minutes = 0;
        }
    }
    updateTime();
}
function updateTime(){
let h = hours<10? "0" + hours : hours;
let s = seconds<10? "0" + seconds : seconds;
let m = minutes<10? "0" + minutes : minutes;
time.innerHTML= h + ":" +  m + ":" + s;

}

function startwatch(){
    if (interval !== null){
        clearInterval(interval);
    }
    interval = setInterval(tick, 1000);
}
function stopwatch(){
    clearInterval(interval);
    updateTime();
}

function resetwatch(){
    clearInterval(interval);
    [hours, minutes, seconds] = [0, 0, 0];
    time.innerHTML = "00:00:00";
    interval = null;
    updateTime();
}