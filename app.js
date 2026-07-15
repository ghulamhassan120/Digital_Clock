function clock() {
    var date = new Date()

    let hours = date.getHours()
    let mintes = date.getMinutes()
    let sec = date.getSeconds()
    let ampm = "AM";


    if (hours >= 12) {
        ampm = "PM";
    }

    if (hours > 12) {
        hours = hours - 12;
    }

    if (hours === 0) {
        hours = 12;
    }

    

    if (hours < 10) hours = '0' + hours
    if (mintes < 10)  mintes = '0' + mintes
    if (sec < 10)  sec = '0' + sec

   

        document.getElementById('time').innerHTML = hours + ':' + mintes + ':' + sec
        document.getElementById('period').innerHTML = ampm
    }
    setInterval(clock, 1000);
    clock();