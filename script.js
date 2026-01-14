function calculateRating() {
    let att = parseFloat(document.getElementById('attempts').value);
    let cmp = parseFloat(document.getElementById('completions').value);
    let yds = parseFloat(document.getElementById('yards').value);
    let tds = parseFloat(document.getElementById('touchdowns').value);
    let ints = parseFloat(document.getElementById('interceptions').value);
    let a = Math.min((((cmp / att) -0.3) *5),2.375);
    let b = Math.min((((yds/ att) -3)*.25),2.375);
    let c = Math.min((((tds/att)) *20),2.375);
    let d = Math.max((2.375 - ((ints/att)*25)),0);
    let result = (((a+b+c+d)/6)*100).toFixed(1);
    let resultNCAA = (((8.4 * yds)+(330*tds)+(100*cmp)-(200*ints))/att).toFixed(1)

    document.getElementById('result').innerText = result;
    document.getElementById('resultNCAA').innerText = resultNCAA;
    
}


