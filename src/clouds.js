function Cloud(x, y, scale) {
    this.x = x;
    this.y = y;
    this.scale = scale;
    this.draw = function() {
        noStroke();
        fill(255);
        ellipse(this.x, this.y, 70 * this.scale, 70 * this.scale);
        ellipse(this.x - 30 * this.scale, this.y + 20 * this.scale, 50 * this.scale, 50 * this.scale);
        ellipse(this.x + 20 * this.scale, this.y + 10 * this.scale, 60 * this.scale, 60 * this.scale);
        ellipse(this.x + 45 * this.scale, this.y + 5 * this.scale, 30 * this.scale, 30 * this.scale);
        
        this.x += random(0.1, 0.6);
        if (this.x > 2000) {
            this.x = -2000;
        }
        
        this.y += random(-0.15, 0.15);
    }
}

function Clouds(clouds) {
    this.draw = function() {
        for (var i = 0; i < clouds.length; i++) {
            clouds[i].draw();
        }
    }
}