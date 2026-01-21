let stars = [];
let amongUsImages = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  // Position canvas behind other elements
  let canvas = document.querySelector('canvas');
  canvas.style.position = 'absolute';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.zIndex = '-1';

  // Load Among Us images
  amongUsImages[0] = loadImage('media/Among-Us.png');
  amongUsImages[1] = loadImage('media/among-us2.png');
  amongUsImages[2] = loadImage('media/among-us3.png');

  // Pre-populate stars on screen
  for (let i = 0; i < 100; i++) {
    let star = new Star();
    star.x = random(width); // Random position across the screen
    stars.push(star);
  }
}

function draw() {
  clear(); // Transparent background

  // Update and draw stars
  for (let star of stars) {
    star.update();
    star.show();
  }

  // Add new stars occasionally
  if (random() < 0.2) { // Higher frequency for way more stars
    stars.push(new Star());
  }

  // Rarely add planets
  if (random() < 0.005) {
    stars.push(new Planet());
  }

  // Very rarely add solar systems
  if (random() < 0.002) {
    let solarSys = new SolarSystem();
    stars.push(...solarSys.members);
  }

  // Ultra rare Among Us figure (only one at a time)
  let hasAmongUs = stars.some(star => star instanceof AmongUs);
  if (!hasAmongUs && random() < 0.0005) {
    stars.push(new AmongUs());
  }

  // Remove stars that are off screen
  stars = stars.filter(star => !star.offscreen());
}

class Star {
  constructor() {
    this.x = -10; // Start off-screen to the left
    this.y = random(height * 0.1, height); // Below the topbar (assuming topbar covers ~10% of height)
    this.speed = random(1, 3);
    this.size = random(1, 3); // Smaller sizes
    this.glow = random(200, 255); // Higher glow intensity
    this.hue = random(20, 80); // Wider hue variation
  }

  update() {
    this.x += this.speed;
  }

  show() {
    colorMode(HSB);
    // Glowing effect with multiple layers
    for (let r = this.size * 4; r > 0; r -= 0.5) {
      let alpha = map(r, 0, this.size * 4, 0, this.glow);
      fill(this.hue, 10, 100, alpha); // Slightly higher saturation for more color
      noStroke();
      ellipse(this.x, this.y, r);
    }
    colorMode(RGB);
  }

  offscreen() {
    return this.x > width + 10;
  }
}

class Planet {
  constructor() {
    this.x = -20; // Start off-screen
    this.y = random(height * 0.1, height);
    this.speed = random(0.5, 1.5); // Slower
    this.size = random(5, 10); // Larger
    this.glow = random(150, 200);
    this.color = color(random(255), random(255), random(255)); // Random colors
  }

  update() {
    this.x += this.speed;
  }

  show() {
    // Glowing planet
    for (let r = this.size * 3; r > 0; r -= 0.5) {
      let alpha = map(r, 0, this.size * 3, 0, this.glow);
      fill(red(this.color), green(this.color), blue(this.color), alpha);
      noStroke();
      ellipse(this.x, this.y, r);
    }
  }

  offscreen() {
    return this.x > width + 20;
  }
}

class SolarSystem {
  constructor() {
    this.members = [];
    let baseX = -30;
    let baseY = random(height * 0.1, height);
    let numStars = random(3, 6);
    for (let i = 0; i < numStars; i++) {
      let star = new Star();
      star.x = baseX + random(-20, 20);
      star.y = baseY + random(-10, 10);
      star.speed = random(0.5, 2); // Slightly slower group
      this.members.push(star);
    }
  }
}

class AmongUs {
  constructor() {
    this.x = -50; // Start off-screen
    this.y = random(height * 0.1, height);
    this.speed = random(0.5, 1); // Slow
    this.size = 40; // Image size
    this.angle = 0;
    this.imgIndex = floor(random(3)); // Random image 0,1,2
  }

  update() {
    this.x += this.speed * 1.5; // Increase speed by 50%
    this.angle += 0.02; // Slow spin
  }

  show() {
    push();
    translate(this.x, this.y);
    rotate(this.angle);
    imageMode(CENTER); // Ensure the image is centered correctly
    image(amongUsImages[this.imgIndex], 0, 0, this.size, this.size); // Adjusted to be picture accurate
    pop();
  }

  offscreen() {
    return this.x > width + 50;
  }
}