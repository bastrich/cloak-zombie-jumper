function Menu(ascendingEventBus) {    
    this.preload = function() {
        this.sounds = {
            menuTheme: loadSound('audio/menu_theme.mp3')
        };
        
        this.images = {
            background: loadImage('images/menu.jpg'),
            tears: []
        }

        this.fonts = {
            menuFont: loadFont('fonts/Barbarian.ttf')
        }
    };
        
    this.init = function() {
        textFont(this.fonts.menuFont);
        textAlign(CENTER);
        textSize(100);
        fill(255, 0, 0);
        stroke(0, 255, 0);
        strokeWeight(2);
        this.menuTextWidth = textWidth("Start,game)");
        this.menuTextHeight = textAscent() + textDescent();
        
        image(this.images.background, 0, 0, width, height);
        for (var i = 0; i < 100; i++) {
            var tearImg = createImg('images/tear.gif');
            tearImg.style("opacity: 0.5; width: 32px; height: 50px;")
            tearImg.position(random(0, 992), random(0, 544));
            this.images.tears.push(tearImg);
        }
        this.sounds.menuTheme.setLoop(true);
        this.sounds.menuTheme.play(); 
    };
    
    this.draw = function() {
        image(this.images.background, 0, 0, width, height);
        for (var i = 0; i < 100; i++) {
            this.images.tears[i].position(this.images.tears[i].x, this.images.tears[i].y + random(1,2));
            if (this.images.tears[i].y > 576) {
                this.images.tears[i].y = -50;
                this.images.tears[i].x = random(0, 992);
            }
        }

        if (this.checkMouseOverMenuText()) {
            textSize(120);
            cursor(HAND);
        } else {
            textSize(100);
            cursor(ARROW);
        }

        var strokePeriod = 100;
        var currentFrame = frameCount % strokePeriod;
        if (currentFrame < strokePeriod / 2) {
            strokeWeight(4 - currentFrame / (strokePeriod / 2) * 2);
        } else {
            strokeWeight(2 + (currentFrame - strokePeriod / 2) / (strokePeriod / 2) * 2);
        }

        textFont(this.fonts.menuFont);
        textAlign(CENTER);
        fill(255, 0, 0);
        stroke(0, 255, 0);

        text("Start,game)", width/2, height/2);
    };
    
    this.finish = function() {
        this.sounds.menuTheme.stop();
        for (var i = 0; i < 100; i++) {
            this.images.tears[i].remove();
            this.images.tears[i] = null;
        }
        this.images.tears = [];
    };
    
    this.mouseClicked = function() {
        if (this.checkMouseOverMenuText()) {
            this.finish();
            ascendingEventBus.menuFinished();
        }
    };
    
    this.checkMouseOverMenuText = function() {
        return mouseX > width/2 - this.menuTextWidth / 2 
                && mouseX < width/2 + this.menuTextWidth / 2
                && mouseY > height/2 - this.menuTextHeight/2 
                && mouseY < height/2 + this.menuTextHeight/2
    };
}


