
function setup() {
  createCanvas(600, 400);
}

function draw() {  
  background(255);
  
  noStroke();
  fill(53);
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
  
  stroke(255, 0, 0);
  strokeWeight(10);
  fill('#994C99');
  rect(250, 175, 100, 50);
  
  stroke('#FFE0FF');
  strokeWeight(5);
  fill('#FFFFCC');
  quad(150, 120, 280, 160, 260, 380, 150, 300)
  quad(450, 120, 320, 160, 340, 380, 450, 300)
  
  noStroke();
  fill(170);
  triangle(170, 240, 230, 200, 230, 280);
  triangle(430, 240, 370, 200, 370, 280);
  
  stroke('#0080FF');
  strokeWeight(15);
  point(40, 100);
  point(98, 44);
  
  noStroke();
  fill('#008000')
  arc(270, 100, 60, 30, -180, radians(60));
  arc(330, 390, 60, 30, -180, radians(60));
  
  stroke('#C0E0FF');
  strokeWeight(15);
  line(65, 120, 130, 400);
  line(470, 0, 535, 280);
  
  stroke(235);
  strokeWeight(5);
  noFill();
  circle(30, 200, 50);
  circle(570, 200, 50);
  
  stroke('#FFCCCC');
  strokeWeight(6);
  fill('#FFB2B2');
  square(430, 45, 57, 10);
  square(85, 165, 57, 10);
  
  stroke('#FFC0FF');
  strokeWeight(6);
  fill('#FF80FF');
  square(455, 275, 80, 17);
  square(123, 30, 80);
  
}
