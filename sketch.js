let angle, aSpeed, r, g, b, d;
let waveBall1, waveBall2;
let posX, posY;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES);
  angle = 0;
  aSpeed = 5;

  posX = random(width);
  posY = random(height);

  // create our objects -- nedds to be same size of class
  waveBall1 = new doubleBall(posX,posY);
  waveBall2 = new doubleBall(width/2,height/2);

}

function draw() {
background(99,105,157,10);

d = sinMap(300,100);
r = sinMap(100,255);
g = sinMap(50,200);
b = sinMap(150,255);

waveBall1.display(r, g, b, d);
waveBall1.update(4);
waveBall1.keepInCanvas();

d = sinMap(10,80);
r = sinMap(200,255);
g = sinMap(20,150);
b = sinMap(100,150);

waveBall2.display(r,g,b,d);
waveBall2.update(4);
waveBall2.keepInCanvas();

angle += aSpeed;
}

///my functions
function sinMap(start2,stop2){

  let myMap;

  myMap = map(sin(angle), -1, 1, start2, stop2);

  return myMap;
}
