function Collectable(x, y, size, floorPos_y) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.turnAngle = 0;
    this.isFound = false;
    this.oscillDirection = round(random(0, 1));
    
    var center = createVector(x, y);
    var initialVector = createVector(0, -size);
    var star = [
            initialVector.copy().add(x, y),
            initialVector.copy().rotate(-2 * PI / 5).add(x, y),
            initialVector.copy().rotate(-2 * PI / 5 * 2).add(x, y),
            initialVector.copy().rotate(-2 * PI / 5 * 3).add(x, y),
            initialVector.copy().rotate(-2 * PI / 5 * 4).add(x, y)
    ];
    
    this.draw = function() {
        stroke(255, 0, 0);
        fill(255, 255, 0);

        beginShape();
        vectorToVertex(turnRight(center, star[0], this.turnAngle));
        vectorToVertex(turnRight(center, star[2], this.turnAngle));
        vectorToVertex(turnRight(center, star[4], this.turnAngle));
        vectorToVertex(turnRight(center, star[1], this.turnAngle));
        vectorToVertex(turnRight(center, star[3], this.turnAngle));
        vectorToVertex(turnRight(center, star[0], this.turnAngle));        
        endShape();
        
        this.turnAngle += 0.02;
        if (this.oscillDirection == 0) {
           this.y -= 0.2;
        } else {
           this.y += 0.2; 
        }
        if (this.y < floorPos_y - this.size - 3 - 3) {
            this.oscillDirection = 1;
        } else if (this.y > floorPos_y - this.size - 3 + 3) {
            this.oscillDirection = 0;
        }
    }

    function turnRight(center, vector, angle) {
        return vector.copy().sub(center.x, center.y).rotate(-angle).add(center.x, center.y);
    }

    function vectorToVertex(vector) {
        vertex(vector.x, vector.y);
    }  
}

function Collectables(collectables) {
    this.items = collectables;
    this.draw = function() {
        for (var i = 0; i < collectables.length; i++) {
            if (!collectables[i].isFound) {
                collectables[i].draw();;
            }
        }
    }
}