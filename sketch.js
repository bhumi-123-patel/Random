function setup() {
  createCanvas(400, 300);
  background(255);
  
  let rows = 6, cols = 8;
  let spacingX = 50;
  let spacingY = 40;
  
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let x = j * spacingX + 30;
      let y = i * spacingY + 30;
      
      let size = random(20, 40); // random circle size
      let col = random(50, 200); // random grayscale
      fill(col);
      noStroke();
      ellipse(x, y, size, size);
    }
  }
}
