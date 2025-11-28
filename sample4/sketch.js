let cornerR, cornerG, cornerB;
let squareR, squareG, squareB;  
let startTime;

function setup() {
  createCanvas(600, 400);
  startTime = millis();
  
  cornerR = 53;
  cornerG = 53;
  cornerB = 53;
  
  squareR = 255;
  squareG = 128;
  squareB = 255;
}

function draw() {
  let elapsedTime = millis() - startTime; 
  
  if (elapsedTime > 1000) {
    cornerR = random(255);
    cornerG = random(255);
    cornerB = random(255);
    
    squareR = random(255);
    squareG = random(255);
    squareB = random(255);
    
    startTime = millis();
  }
  
  background(255);
  
  noStroke();
  fill(cornerR, cornerG, cornerB);
  ellipse(0, 0, 200, 200);
  ellipse(600, 0, 200, 200);
  ellipse(0, 400, 200, 200);
  ellipse(600, 400, 200, 200);  
  
  noStroke();
  fill(255);
  ellipse(50, 50, 20, 20);
  ellipse(550, 50, 20, 20);
  ellipse(50, 350, 20, 20);
  ellipse(550, 350, 20, 20);
  
  let grow = frameCount * 2;
  
  let rectW = 100 + grow;
  let rectH = 50  + grow * 0.5;
  
  let cx = 250 + 100 / 2;      
  let cy = 175 + 50  / 2;
  
  let rectX = cx - rectW / 2;
  let rectY = cy - rectH / 2;
  
  stroke(255, 0, 0);
  strokeWeight(10);
  fill('#994C99');
  rect(rectX, rectY, rectW, rectH);
  
  stroke('#FFE0FF');
  strokeWeight(5);
  fill('#FFFFCC');
  quad(150, 120, 280, 160, 260, 380, 150, 300)
  quad(450, 120, 320, 160, 340, 380, 450, 300)
  
  noStroke();
  fill(170);
  let t = frameCount * 0.05;
  let dy = sin(t) * 20;
  let dx = cos(t) * 20;
  triangle(170 + dx, 240 + dy, 230 + dx, 200 + dy, 230 + dx, 280 + dy);
  triangle(430 - dx, 240 + dy, 370 - dx, 200 + dy, 370 - dx, 280 + dy);
  
  stroke('#0080FF');
  strokeWeight(15);
  point(40, 100);
  point(98, 44);
  
  noStroke();
  fill('#008000')
  arc(270, 100, 60, 30, -180, radians(60));
  arc(330, 390, 60, 30, -180, radians(60));
  
  stroke('#C0E0FF');
  strokeWeight(10);
  line(65, 120, 130, 400);
  line(470, 0, 535, 280);
  
  stroke(235);
  strokeWeight(5);
  noFill();
  let tCircle = frameCount * 0.05;
  let dxCircle = sin(tCircle) * 20;
  let dyCircle = sin(tCircle) * 20;

  circle(30 + dxCircle, 200 + dyCircle, 50);
  circle(570 + dxCircle, 200 + dyCircle, 50);
  
  stroke('#FFCCCC');
  strokeWeight(6);
  fill('#FFB2B2');
  square(430, 45, 57, 10);
  square(85, 165, 57, 10);
  
  stroke('#FFC0FF');
  strokeWeight(6);
  fill(squareR, squareG, squareB);
  square(455, 275, 80, 17);
  square(123, 30, 80);
  
}

function keyPressed() {
  if (key === 's') {
    saveGif('mySketch', 10); 
  }
}