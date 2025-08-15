function Map(
    width, 
    height,
    floorPos_y,
    trees,
    clouds,
    mountains,
    collectables,
    canyons,
    enemies,
    flagpole) {
        
    this.width = width;
    this.height = height;
    this.floorPos_y = floorPos_y;
        
    this.trees = trees;
    this.clouds = clouds;
    this.mountains = mountains;
    this.collectables = collectables;
    this.canyons = canyons;
    this.enemies = enemies;
    this.flagpole = flagpole;
        
    this.floorPos_y = floorPos_y;
    
    // Variable to control the background scrolling.
    this.scrollPos = 0;
    
    this.draw = function() {
        background(100, 155, 255); // fill the sky blue

        noStroke();
        fill(0,155,0);
        rect(0, floorPos_y, width, height/4); // draw some green ground

        push();
        translate(this.scrollPos, 0);

        this.canyons.draw();
        this.clouds.draw();
        this.mountains.draw();
        this.trees.draw();
        this.collectables.draw();
        this.enemies.draw(this.scrollPos);
        this.flagpole.draw();

        pop();
    }
}