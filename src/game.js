function Game() {
    
    this.width = 1024;
    this.height = 576;
    
    var self = this;
    
    this.startNewScene = function(scene) {
        noLoop();
        this.scene = scene;
        this.scene.init();
        loop();
    };
    
    this.ascendingEventBus = {
        preloadFinished: function() {
            self.startNewScene(self.scenes.menu);
        },
        menuFinished: function() {
            self.startNewScene(self.scenes.gameplay);
        },
        gameplayFinished: function() {
            self.startNewScene(self.scenes.menu);
        }
    };
    
    this.scenes = {
        preload: new Preload(this.ascendingEventBus),
        menu: new Menu(this.ascendingEventBus),
        gameplay: new Gameplay(this.ascendingEventBus, this.width, this.height)  
    };
    
    this.preload = function() {
        soundFormats('mp3');
        
        this.scenes.preload.preload();
        this.scenes.menu.preload();
        this.scenes.gameplay.preload();
    };

    this.init = function() {
        createCanvas(this.width, this.height);
        
        var hackImg = createImg("images/hack_background.png");
        hackImg.style("z-index: 5;");
        hackImg.position(0, 0);
        
        this.scene = this.scenes.preload;
        this.scene.init();
    }    
    
    this.draw = function() {
        this.scene.draw();
    };
    
    this.keyPressed = function() {
        if (this.scene.keyPressed) {
            this.scene.keyPressed(keyCode);
        } 
    }
    
    this.keyReleased = function() {
        if (this.scene.keyReleased) {
            this.scene.keyReleased(keyCode);
        }
    }
    
    this.mouseClicked = function() {
        if (this.scene.mouseClicked) {
            this.scene.mouseClicked(keyCode);
        }
    }    
}


