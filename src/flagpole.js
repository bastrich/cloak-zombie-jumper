function Flagpole(x, y) {
    this.isReached = false;
    this.x = x;
    this.y = y;
    this.draw = function() {
        push();
        var width = 40;
        var height = 160;
        fill(0, 0, 0);
        rect(this.x, this.y - height, width, height);
        fill(100, 155, 255);
        noStroke();
        ellipse(this.x, this.y - height / 2, width/2, height);
        ellipse(this.x + width, this.y - height / 2, width/2, height);
        ellipse(this.x + width/2, this.y - height, width/2, width/2);
        if (this.isReached) {
            fill(255, 255, 0);
        } else {
            fill(255, 0, 0);
        }
        ellipse(this.x + width/2, y - height * 1.07, width * 0.5, height * 0.2);
        pop(); 
    }
}