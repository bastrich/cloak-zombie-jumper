function Preload(ascendingEventBus) {    
    this.preload = function() {
        this.fonts = {
            greetingFont: loadFont('fonts/eminenz.ttf'),
        }
    };
        
    this.init = function() {};
    
    this.draw = function() {
        fill(255);
        noStroke();
        rect(0, 0, width, height);
        fill(0);
        textAlign(CENTER);
        textFont(this.fonts.greetingFont);

        textSize(50);
        text("A/D - Move left/right", width/2, height/10 * 2);
        text("Space - Jump", width/2, height/10 * 3);
        text("F - Fire", width/2, height/10 * 4);

        textSize(80);
        text("Press Enter to start", width/2, height/10 * 7);
    };
    
    this.finish = function() {};
    
    this.keyPressed = function() {
        if (keyCode === 13) {
            ascendingEventBus.preloadFinished();
        }
    };
}


