let buttonlock=true
const grid = document.getElementById("buttongrid")
const winningbutton = Math.floor(Math.random() * 100);
const message = document.getElementById("message");
const talk = new Audio("talk.wav");

const briefing = new Audio("Investigations.mp3");
briefing.loop = true;
briefing.volume=0.25;
const selection = new Audio("Sneaky Adventure.mp3");
selection.loop = true;
selection.volume=0.25;
const win = new Audio("Who Likes to Party.mp3");
win.volume=0.25;
win.loop = true;

talk.volume = 0.25
let typing;
function typewriter(text, speed=40) {
    message.textContent="";
    let i=0;
    clearInterval(typing);
    typing=setInterval(() => {
        message.textContent += text.charAt(i); //i used a bit of ai round these parts since i didnt know how to make a typewriter writing effect... ive learned how to do it know tho :P
        if (text.charAt(i) != " ") {
            talk.currentTime=0;
            talk.play();
        }
        i++;

        if (i >= text.length) {
            clearInterval(typing);
        }
    }, speed);
}

const wrong = new Audio("wrong.mp3")
const clicky = new Audio("click.mp3")
const right = new Audio ("tada.mp3")
const skip = document.getElementById("skip")
const flashbang = new Audio("flashbang.mp3")
const eas=new Audio("eas.mp3")
const start = document.getElementById("start");
const back = new Image("image.png")


let timeout = [];

for (let i = 0; i < 100; i++) {
    const button = document.createElement("button");
    button.id = "button-" + i;

    if (i==winningbutton) {
        timeout.forEach(clearTimeout);
        timeout=[];
        clearInterval(typing);
        button.style.setProperty("background", "green", "important");
    }

    button.addEventListener("click", () => {
        if (buttonlock) return;
        buttonlock = true;
        clicky.currentTime=0;
        clicky.play();
        if (i === winningbutton) {
            skip.style.display='none';

            right.currentTime=0;
            right.play();
            grid.style.display='none';
            message.style.display='none';
            document.getElementById("title").style.display = "none";
            document.getElementById("subtitle").style.display = "none";
            document.getElementById("yay").style.display="block";
            selection.pause();
            briefing.pause();
            selection.pause();
            win.currentTime=0;
            win.play();
        } else {
            skip.style.display='none';
            selection.pause();
            wrong.currentTime=0;
            briefing.pause();
            selection.pause();
            wrong.play();
            timeout.forEach(clearTimeout);
            timeout=[];

            typewriter(" ");
            timeout.push(setTimeout(() => {
                typewriter("YOU")
            }, 7000));

            timeout.push(setTimeout(() => {
                typewriter("oh my god OH MY GOD")
            
            }, 4500))

            timeout.push(setTimeout(() => {
                typewriter("NO NO NO NO NO ")
            }, 6000))

            timeout.push(setTimeout(() => {
                typewriter("wait")
            }, 2500))

            timeout.push(setTimeout(() => {
                typewriter("FREAKING")
            
            }, 8000))

            timeout.push(setTimeout(() => {
                typewriter("MORON.")
            }, 9000))

            timeout.push(setTimeout(() => {
                typewriter("DO YOU NOT REALISE WHAT YOUVE DON-")
            }, 10000))


            timeout.push(setTimeout(() => {
                selection.pause();
                briefing.pause();
                eas.currentTime=0;
                eas.play()
                let easy=1;
                eas.onended=() => {
                    if (easy<3) {
                        easy++;
                        eas.currentTime=0;
                        eas.play();
                    }
                };

                flashbang.currentTime=0;
                flashbang.play()
                const flash = document.getElementById("flash")
                flash.classList.remove("active");
                void flash.offsetWidth;
                flash.classList.add("active");
                setTimeout(() => {
                    grid.style.display='none';
                    message.style.display='none';
                    document.querySelector("h1").style.display ='none';
                    document.querySelector("h2").style.display='none';
                    document.getElementById("joever").style.display="block";

            }, 300);
         }, 11500));
            

        }
    })
    grid.appendChild(button);
}

//start (pre button lcick)

const intro3 = "pick a button, any button."

start.addEventListener("click", () => {
    briefing.currentTime=0;
    briefing.play();
    skip.style.display='block';
    document.getElementById("main").style.display='none';
    document.getElementById("message").style.display='block';
    const intro = "You've been selected for a not so secret government mission. Aliens, Nukes, Tsunamis, Kanye West, you name it, they're ALL coming after you. But fret not! One of those buttons instantly saves humanity. I've got no idea how or why or which or when so dont even bother asking. Its your job to pick a button, and save us all. The fate of the human race, heck, life on earth is in YOUR hands.."
    const intro2 = "...Just so you know, if you pick the wrong button, you WILL be held criminally liable for all forthcoming damage caused by the other disasters, and WILL be promptly executed, tortured, and/or offered as a sacrifice. No pressure!"  
    typewriter(intro,60)
    timeout.push(setTimeout(() => {typewriter(intro2, 60)}, 25500)); 
    timeout.push(setTimeout(() => {typewriter(intro3, 60)}, 40000));
    timeout.push(setTimeout(() => {buttonlock=false, briefing.pause(), selection.currentTime=0, selection.play();}, 25500+intro2.length*60));
    document.getElementById("title").style.display='block';
    document.getElementById("subtitle").style.display='block';
    grid.style.display='grid';
});

skip.addEventListener("click", () => {
    timeout.forEach(clearTimeout);
    timeout=[];
    clearInterval(typing);
    typewriter(intro3, 60);
    buttonlock = false;
    briefing.pause();
    selection.currentTime=0;
    selection.play()
})


document.querySelectorAll(".restart").forEach(button => {
    button.addEventListener("click", () => {   //i used some ai in this part since i didnt know how to make multiple restart buttons under the same class.
        location.reload();
    });
});

