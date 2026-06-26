const heart = document.getElementById("heart");

let t = 0;

function draw(){

    let html = "";

    let k = 1 + Math.sin(t/8)*0.12;

    let letter = 0;

    for(let y=15;y>-15;y--){

        for(let x=-30;x<30;x++){

            let a = x*0.05/k;
            let b = y*0.1/k;

            if((a*a+b*b-1)**3-a*a*b*b*b<=0){

                html += `<span style="color:hsl(${(t*4+x+y)%360},100%,60%)">${"РОМА"[letter%4]}</span>`;
                letter++;

            }else{
                html+=" ";
            }
        }

        html+="\n";
    }

    heart.innerHTML = html;

    t++;

}

setInterval(draw,50);