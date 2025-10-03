var angle =25;
r = 255
g = 255
b = 255

r1 = 255
g1 = 255
b1 = 255

r2 = 255
g2 = 255
b2 =255

r3 = 255
g3 = 255
b3 =255


let colorswapTIME = 2500
let colorswapTIME2 = 2500
let colorswapTIME3 = 2500
let colorswapTIME4 = 2500
let SWAPTIME = 0
let SWAPTIME2 = 0
let SWAPTIME3 = 0
let SWAPTIME4 = 0


function setup() {
  
    createCanvas(800, 500);

}

function draw() {
  background (0)
  var currentTime = millis();

  


  //Lines in da box

if (currentTime - SWAPTIME > colorswapTIME) {
  r = random(255);
  g = random(255);
  b = random(255);
  SWAPTIME = currentTime;
}

fill(r,g,b)
rect(0, 35, 400, 25 )
rect(0, 85, 400, 25 )
rect(0, 135, 400, 25 )
rect(0, 180, 400, 25 )



push();
//Lines in da 2nd box



if (currentTime - SWAPTIME2 > colorswapTIME2) {
  r1 = random(100);
  g1 = random(50);
  b1 = random(255);
  SWAPTIME2 = currentTime;
}

fill(r1,g1,b1)
translate(730, 0)
rotate(HALF_PI)
rect(0, -35, 220, 25 )
rect(0, 25, 220, 25 )
rect(0, 85, 220, 25 )
rect(0, 145, 220, 25 )
rect(0, 205, 220, 25 )
rect(0, 265, 220, 25 )
pop()
//Lines in da third box
push()

if (currentTime - SWAPTIME3 > colorswapTIME3) {
  r2 = random(255);
  g2 = random(255);
  b2 = random(255);
  SWAPTIME3 = currentTime;
}

fill(r2, g2, b2);

translate(730, 0)
rotate(HALF_PI)
translate(350, -110)
rotate(.65)

translate(15, 40)
rotate(.32)
rect(205, 270, 80, 25 )
rect(131, 220, 189, 25 )
rect(60, 170, 295, 25 )
rect(1, 130, 383, 25 )
rect(-60, 80, 475, 25 )
rect(-60, 30, 475, 25 )
rect(-60, -20, 475, 25 )
rect(-60, -70, 475, 25 )
rect(-60, -120, 475, 25 )
pop();
//Lines in da fourth box

push();


if (currentTime - SWAPTIME4 > colorswapTIME4) {
  r3 = random(255);
  g3 = random(55);
  b3 = random(120);
  SWAPTIME4 = currentTime;
}

fill(r3, g3, b3);

translate(730, 0)
rotate(HALF_PI)

translate(340, -110)
rotate(.75)

translate(417, 230)
rotate(1.2)

translate(51, -93)
rotate(.25)
rect(100, 280, 68, 25 )
rect(65, 230, 172, 25 )
rect(20, 180, 286, 25 )
rect(-7, 130, 383, 25 )
rect(-50, 80, 475, 25 )
rect(-60, 30, 475, 25 )
rect(-60, -20, 475, 25 )
rect(-60, -70, 475, 25 )
rect(-60, -120, 475, 25 )
pop();


//Dividing Lines
  fill(0)
  rect(390, 0, 20, 10000);
  rect(0, 0, 20, 10000);
  rect(790, 0, 20, 10000);


  rect(0, 210, 10000, 20);
  rect(0, 0, 10000, 20);
  rect(0, 490, 10000, 20);

    
}