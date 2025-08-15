function Tree(x, y) {
    this.x = x;
    this.y = y;
    this.draw = function() {
        noStroke();
        fill(139, 69, 19);
        rect(x, y - 56, 20, 56);
        fill(34, 139, 34);
        ellipse(x + 10, y - 76, 60, 60);
        ellipse(x + 10, y - 106, 30, 30);  
    }
}

function Trees(trees) {
    this.items = trees;
    this.draw = function() {
        for (var i = 0; i < trees.length; i++) {
            trees[i].draw();
        }
    };
}