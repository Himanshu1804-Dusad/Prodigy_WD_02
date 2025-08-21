var isStop = true;
var s = 0;
var min = 0;
var hr = 0;

function Start() {
    console.log("starting");
    if (isStop == true) {
        isStop = false;
        timer();
    }
}

function timer() {
    if (isStop == false) {
        s = parseInt(s);
        min = parseInt(min);
        hr = parseInt(hr);
        
        s++;
        if (s == 60) {
            s = 0;
            min++;
        }

        if (min == 60) {
            min = 0;
            hr++;
        }

        var sec = s;
        var m = min;
        var h = hr;

        if (sec < 10) {
            sec = "0" + sec;  // avoid changing s directly to keep it as number
        }
        if (m < 10) {
            m = "0" + m;
        }
        if (h < 10) {
            h = "0" + h;
        }

        stopwatch.innerHTML = h + " : " + m + " : " + sec;

        setTimeout("timer()", 1000);  // your original style kept as is
    }
}

function Stop() {
    isStop = true;
}

function Reset() {
    isStop = true;
    s = 0;
    min = 0;
    hr = 0;

    stopwatch.innerHTML = "00 : 00 : 00";
}
