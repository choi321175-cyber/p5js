let eyeOffsetX = 0;
let eyeOffsetY = 0;
let speed = 3;
let bgColor;
let circleColor;

function setup() {
  createCanvas(600, 400);
  bgColor = color(220, 235, 250);
  circleColor = color(255, 255, 0);
}

function draw() {
  background(bgColor);
  
  let cx = width / 2;
  let cy = height / 2 - 20;

  let skinColor = color(252, 237, 227);
  let hairColor = color(70, 50, 40);
  let blueColor = color(50, 100, 200);
  let whiteColor = color(245, 245, 245);
  let lipColor = color(255, 120, 120);
  let blushColor = color(255, 180, 180, 100);
  let glassesColor = color(50, 50, 50);
 

  fill(hairColor);
  noStroke();
  beginShape();
  vertex(cx - 80, cy - 80);
  quadraticVertex(cx - 220, cy + 150, cx - 120, 400); 
  vertex(cx + 120, 400);
  quadraticVertex(cx + 220, cy + 150, cx + 80, cy - 80);
  endShape(CLOSE);

  fill(blueColor);
  noStroke();
  rectMode(CENTER);
  rect(cx, cy + 250, 250, 250, 30);

  fill(whiteColor);
  circle(cx, cy + 180, 12);
  circle(cx, cy + 205, 12);

  fill(skinColor);
  stroke(40);
  strokeWeight(2);
  rect(cx, cy + 130, 50, 40);

  fill(skinColor);
  ellipse(cx, cy, 250, 260);

  fill(hairColor);
  stroke(40);
  arc(cx, cy, 250, 260, PI, TWO_PI);

  fill(blushColor);
  noStroke();
  ellipse(cx - 80, cy + 30, 50, 30);
  ellipse(cx + 80, cy + 30, 50, 30);

  fill(255);
  stroke(40);
  strokeWeight(2);
  ellipse(cx - 60, cy + 10, 60, 55);
  ellipse(cx + 60, cy + 10, 60, 55);
  
  fill(hairColor);
  noStroke();
  circle(cx - 60 + eyeOffsetX, cy + 10 + eyeOffsetY, 25);
  circle(cx + 60 + eyeOffsetX, cy + 10 + eyeOffsetY, 25);
  
   if (keyIsPressed) {
    if (keyCode === UP_ARROW) {
      eyeOffsetY -= speed;
    } else if (keyCode === DOWN_ARROW) {
      eyeOffsetY += speed;
    } else if (keyCode === LEFT_ARROW) {
      eyeOffsetX -= speed;
    } else if (keyCode === RIGHT_ARROW) {
      eyeOffsetX += speed;
    }
   }
 
  fill(255);
  circle(cx - 65, cy + 5, 10);
  circle(cx + 55, cy + 5, 10);

  noFill();
  stroke(40);
  strokeWeight(2);
  arc(cx, cy + 75, 20, 20, 0.2, PI - 0.2);
  

  noFill();
  stroke(glassesColor);
  strokeWeight(10);
  rectMode(CENTER);
  rect(cx - 60, cy + 10, 80, 60, 10); 
  rect(cx + 60, cy + 10, 80, 60, 10); 
  line(cx - 20, cy + 10, cx + 20, cy + 10);
  line(cx - 100, cy, cx - 150, cy - 20); 
  line(cx + 100, cy, cx + 150, cy - 20);
  
  fill(circleColor);
  noStroke();
  ellipse(550, 50, 60, 60);
}

function mousePressed() {
  bgColor = color(random(255), random(255), random(255));
  
  fill(100, 150, 255);
  noStroke();          
  circle(mouseX, mouseY, 50); 
}

function keyPressed() {
  if (key === 'R' || key === 'r') {
    circleColor = color(255, 0, 0);
  } else if (key === 'G' || key === 'g') {
    circleColor = color(0, 255, 0);
  } else if (key === 'B' || key === 'b') {
    circleColor = color(0, 0, 255);
  } else if (key === ' ') {
    circleColor = color(245, 245, 0);
  }
  
  else if (key === 's' || key === 'S') {
    saveGif('mySketch', 10);
  }
}