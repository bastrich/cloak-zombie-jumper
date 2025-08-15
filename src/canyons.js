function Canyon(x, y, width) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.bubbles = new Bubbles(x, y, width);
    this.draw = function() {
        noStroke();
        fill(255, 215, 0);
        triangle(
            this.x + this.width / 2, 100, 
            this.x, height, 
            this.x + this.width, height
        );
        fill(100, 155, 255);
        triangle(
            this.x + this.width / 2, 100, 
            this.x + 0.12 * this.width, 456, 
            this.x + 0.88 * this.width, 456
        );
        
        this.bubbles.draw();
    }
    
    function Bubble(x, y, canyonX, canyonY, canyonWidth) {
        this.x = x;
        this.y = y;
        this.draw = function() {
            noStroke();
            fill(255, 255, 0, (1 - (456 - this.y) / (456 - 300)) * 255);
            ellipse(this.x, this.y, 5, 5);
            this.y -= random(0.5, 2);

            if (this.y < 300) {
                var bubbleXPos1 = canyonX + canyonWidth/2 - canyonWidth/2 * (canyonY - 100) / (height - 100) + 3;
                var bubbleXPos2 = canyonX + canyonWidth/2 + canyonWidth/2 * (canyonY - 100) / (height - 100) - 3;
                this.x = random(bubbleXPos1, bubbleXPos2);
                this.y = 456;
            }
        }
    }

    function Bubbles(canyonX, canyonY, canyonWidth) {
        var bubbles = [];
        for (var i = 0; i < 50; i++) {
            bubbles.push(new Bubble(random(canyonX, canyonX + canyonWidth), random(300, 456), canyonX, canyonY, canyonWidth));
        }
        this.bubbles = bubbles;
        
        this.draw = function() {
            for (var i = 0; i < bubbles.length; i++) {
                bubbles[i].draw();
            }
        }
    }
}

function Canyons(canyons) {
    this.items = canyons;
    this.draw = function() {
        for (var i = 0; i < canyons.length; i++) {
            canyons[i].draw();
        }
    }
}