function Gameplay(ascendingEventBus, width, height) {
    var self = this;
    
    this.preload = function() {
        this.sounds = {
            gameTheme: loadSound('audio/game_theme.mp3'),
            jump: loadSound('audio/jump.mp3'),
            thunder: loadSound('audio/thunder.mp3'),
            victoryTheme: loadSound('audio/victory_theme.mp3'),
            gameOverTheme: loadSound('audio/game_over_theme.mp3')
        };
        
        this.fonts = {
            elixia: loadFont('fonts/ELIXIA.ttf'),
            hud: loadFont('fonts/JustMyType-KePl.ttf')
        }
    };
    
    this.ascendingEventBus = Object.assign(
        ascendingEventBus, 
        {
            decreaseLives: function() {
                self.lives--;
                if (self.lives >= 1) {
                    self.map.scrollPos = 0;
                    self.character.finish();
                    self.character = new Character(self.characterStart_x, self.floorPos_y, self.map, self.sounds.jump, self.ascendingEventBus);
                } else {
                    self.game_over = true;  
                }
                self.character.finish();
            },
            increaseScore: function() {
                self.game_score++;
            },
            thunder: function() {
                self.sounds.thunder.play();
            },
            win: function() {
                self.win = true;
                self.character.finish();
            }
        }
    );
    
    this.init = function() {
        this.floorPos_y = height * 3/4;
        this.lives = 3;
        this.game_score = 0;
        this.characterStart_x = width/2;
        
        this.sounds.gameTheme.setLoop(true);
        this.sounds.gameTheme.setVolume(0.4);
        this.sounds.gameTheme.play();

        this.map = (new MapGenerator(
            width, 
            height,
            this.floorPos_y,
            30,
            40,
            10,
            15,
            10,
            10,
            this.characterStart_x))
        .generate();
        
        this.character = new Character(this.characterStart_x, this.floorPos_y, this.map, this.sounds.jump, this.ascendingEventBus);
        
        this.win = false;
        this.game_over = false;
    };
    
    this.draw = function() {
        this.map.draw();
        
        if (!this.win && !this.game_over) {
           this.character.draw(); 
        }
        
        //draw HUD
        textSize(20);
        noStroke();
        fill(255, 0, 255);
        textFont(this.fonts.hud);
        textAlign(LEFT, TOP);
        textStyle(BOLD);
        text("Score: " + this.game_score, 5, 10);
        
        for (var i = 0; i < this.lives; i++) {
            stroke(0);
            fill(255, 0, 0);
            rect(width - 20 - i * 20, 5, 15, 15);
        }
        
        if (this.win) {
            textAlign(CENTER, CENTER);
            textSize(40);
            stroke(255, 255, 0);
            fill(0, 255, 0);
            textFont(this.fonts.elixia);
            textStyle(BOLD);
            text("Level complete. Press space to continue.", width/2, height/2);
            this.sounds.gameTheme.stop();
            if (!this.sounds.victoryTheme.isPlaying()) {
                 this.sounds.victoryTheme.play();
            }
            return;
        } else if (this.game_over) {
            textAlign(CENTER, CENTER);
            textSize(40);
            stroke(255, 0, 0);
            fill(0);
            textFont(this.fonts.elixia);
            textStyle(BOLD);
            text("Game over. Press space to continue.", width/2, height/2);
            this.sounds.gameTheme.stop();
            if (!this.sounds.gameOverTheme.isPlaying()) {
                this.sounds.gameOverTheme.play();   
            }
            return;
        }
        

    };
    
    this.finish = function() {
        this.sounds.gameTheme.stop();
        this.sounds.victoryTheme.stop();
        this.sounds.gameOverTheme.stop();
        
        for (var i = 0; i < this.map.enemies.items.length; i++) {
            if (this.map.enemies.items[i].enemyImage) {
                this.map.enemies.items[i].enemyImage.remove();
            }
        }
    }
    
    this.keyPressed = function(keyCode) {
        if (!this.win && !this.game_over) {
            this.character.keyPressed(keyCode);
        }
        if ((this.win || this.game_over) && keyCode === 32) {
            this.finish();
            ascendingEventBus.gameplayFinished();
        }
    }
    
    this.keyReleased = function(keyCode) {
        this.character.keyReleased(keyCode);
    }
}