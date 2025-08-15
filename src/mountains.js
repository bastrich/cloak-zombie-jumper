function Mountain(x, y, width, height) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.draw = function() {
        noStroke();
        fill(100);
        triangle(
            this.x + this.width, y - 0.6 * this.height, 
            this.x + 0.7 * this.width, y, 
            this.x + 1.4 * this.width, y
        );
        fill(150);
        triangle(
            this.x + 0.6 * this.width, y - this.height, 
            this.x, y, 
            this.x + this.width, y
        );
        fill(240);
        triangle(
            this.x + 0.6 * this.width, y - this.height, 
            this.x + 0.42 * this.width, y - 0.7 * this.height, 
            this.x + 0.72 * this.width, y - 0.7 * this.height
        );
    }
    
}

function Mountains(mountains) {
    this.items = mountains;
    this.draw = function() {
        for (var i = 0; i < mountains.length; i++) {
            mountains[i].draw();
        }
    }   
}
