function Character(x, y, map, jumpSound, ascendingEventBus) {
    
    this.LIGHNING_DURATION = 40;
    
    this.x = x;
    this.y = y;
    this.map = map;
    
    this.isLeft = false;
    this.isRight = false;
    this.isFalling = false;
    this.isPlummeting = false;
    this.throwFire = false;
    
    // Variable to store the real position of the gameChar in the game
    // world. Needed for collision detection.
    this.world_x = x - map.scrollPos;
    
    var self = this;
    
    this.draw = function() {
        if (map.flagpole.isReached) {
            ascendingEventBus.win();
            return;
        }
        
        var x = this.x;
        var y = this.y;
        
        if(this.isLeft && this.isFalling)
        {
            // add your jumping-left code
            //legs
            stroke(0);
            strokeWeight(3);
            line(x - 6, y - 20, x - 10, y - 6);
            line(x - 10, y - 6, x - 5, y - 2);
            line(x + 6, y - 20, x + 12, y - 5);
            line(x + 12, y - 5, x + 15, y - 10);
            //body
            fill(255, 0, 0);
            ellipse(x, y - 30, 12, 45);
            stroke(0, 255, 0);
            strokeWeight(3);
            line(x - 5, y - 25, x, y - 35);
            line(x, y - 35, x - 5, y - 35);
            fill(0);
            noStroke();
            triangle(x + 6, y - 45, x + 25, y - 10, x + 10, y - 20);
            //hands
            stroke(0);
            strokeWeight(3);
            line(x, y - 40, x + 20, y - 45);
            //face
            fill(255);
            stroke(0);
            strokeWeight(2);
            ellipse(x, y - 60, 10, 30);
            fill(255, 0, 0);
            ellipse(x - 4, y - 65, 6, 5);
            fill(0);
            triangle(x, y - 53, x - 5, y - 50, x - 5, y - 56)
        }
        else if(this.isRight && this.isFalling)
        {
            // add your jumping-right code
            //legs
            stroke(0);
            strokeWeight(3);
            line(x + 6, y - 20, x + 10, y - 6);
            line(x + 10, y - 6, x + 5, y - 2);
            line(x - 6, y - 20, x - 12, y - 5);
            line(x - 12, y - 5, x - 15, y - 10);
            //body
            fill(255, 0, 0);
            ellipse(x, y - 30, 12, 45);
            stroke(0, 255, 0);
            strokeWeight(3);
            line(x + 5, y - 25, x, y - 35);
            line(x, y - 35, x + 5, y - 35);
            fill(0);
            noStroke();
            triangle(x - 6, y - 45, x - 25, y - 10, x - 10, y - 20);
            //hands
            stroke(0);
            strokeWeight(3);
            line(x, y - 40, x - 20, y - 45);
            //face
            fill(255);
            stroke(0);
            strokeWeight(2);
            ellipse(x, y - 60, 10, 30);
            fill(255, 0, 0);
            ellipse(x + 4, y - 65, 6, 5);
            fill(0);
            triangle(x, y - 53, x + 5, y - 50, x + 5, y - 56)
        }
        else if(this.isLeft)
        {
            // add your walking left code
            //legs
            stroke(0);
            strokeWeight(3);
            line(x - 6, y - 20, x - 10, y - 6);
            line(x - 10, y - 6, x - 5, y - 2);
            line(x + 6, y - 20, x + 10, y - 1);
            //body
            fill(255, 0, 0);
            ellipse(x, y - 30, 12, 50);
            stroke(0, 255, 0);
            strokeWeight(3);
            line(x-5, y - 25, x, y - 35);
            line(x, y - 35, x-5, y - 35);
            fill(0);
            noStroke();
            triangle(x + 6, y - 45, x + 25, y - 10, x + 10, y - 20);
            //hands
            stroke(0);
            strokeWeight(3);
            line(x, y - 40, x-20, y - 45);
            //face
            fill(255);
            stroke(0);
            strokeWeight(2);
            ellipse(x, y - 60, 10, 30);
            fill(255, 0, 0);
            ellipse(x - 4, y - 65, 6, 5);
            line(x - 4, y - 53, x, y - 53);

        }
        else if(this.isRight)
        {
            // add your walking right code
            //legs
            stroke(0);
            strokeWeight(3);
            line(x + 6, y - 20, x + 10, y - 6);
            line(x + 10, y - 6, x + 5, y - 2);
            line(x - 6, y - 20, x - 10, y - 1);
            //body
            fill(255, 0, 0);
            ellipse(x, y - 30, 12, 50);
            stroke(0, 255, 0);
            strokeWeight(3);
            line(x + 5, y - 25, x, y - 35);
            line(x, y - 35, x + 5, y - 35);
            fill(0);
            noStroke();
            triangle(x - 6, y - 45, x - 25, y - 10, x - 10, y - 20);
            //hands
            stroke(0);
            strokeWeight(3);
            line(x, y - 40, x + 20, y - 45);
            //face
            fill(255);
            stroke(0);
            strokeWeight(2);
            ellipse(x, y - 60, 10, 30);
            fill(255, 0, 0);
            ellipse(x + 4, y - 65, 6, 5);
            line(x + 4, y - 53, x, y - 53);

        }
        else if(this.isFalling || this.isPlummeting)
        {
            // add your jumping facing forwards code
            //hands
            stroke(0);
            strokeWeight(3);
            line(x + 6, y - 50, x + 15, y - 28);
            line(x + 15, y - 28, x + 20, y - 35);
            line(x - 6, y - 50, x - 15, y - 28);
            line(x - 15, y - 28, x - 20, y - 35);
            //legs
            line(x - 6, y - 20, x - 10, y - 6);
            line(x - 10, y - 6, x - 5, y - 2);
            line(x + 6, y - 20, x + 10, y - 6);
            line(x + 10, y - 6, x + 5, y - 2);
            //body
            fill(255, 0, 0);
            ellipse(x, y - 30, 20, 50);
            stroke(0, 255, 0);
            strokeWeight(3);
            triangle(x, y - 25, x - 5, y - 35, x + 5, y - 35);
            //face
            fill(255);
            stroke(0);
            strokeWeight(2);
            ellipse(x, y - 60, 18, 30);
            fill(255, 0, 0);
            ellipse(x - 4, y - 65, 6, 5);
            ellipse(x + 4, y - 65, 6, 5);
            line(x, y - 62, x, y - 55);
            fill(0);
            noStroke();
            ellipse(x, y - 50, 7, 7);
        }
        else
        {
            // add your standing front facing code
            //hands
            stroke(0);
            strokeWeight(3);
            line(x + 6, y - 50, x + 16, y - 20);
            line(x - 6, y - 50, x - 16, y - 20);
            //legs
            line(x - 6, y - 20, x - 10, y - 1);
            line(x + 6, y - 20, x + 10, y - 1);
            //body
            fill(255, 0, 0);
            ellipse(x, y - 30, 20, 50);
            stroke(0, 255, 0);
            strokeWeight(3);
            triangle(x, y - 25, x - 5, y - 35, x + 5, y - 35);
            //face
            fill(255);
            stroke(0);
            strokeWeight(2);
            ellipse(x, y - 60, 18, 30);
            fill(255, 0, 0);
            ellipse(x - 4, y - 65, 6, 5);
            ellipse(x + 4, y - 65, 6, 5);
            line(x, y - 62, x, y - 55);
            line(x - 5, y - 53, x + 5, y - 53);
        }

        this.checkCollectable();
        this.checkCanyon();

        //enable or disable gravity
        if (this.y < map.floorPos_y - 5) {
            this.y += 1.5;
            this.isFalling = true;
        } else {
            this.isFalling = false;
        }

        if (this.isPlummeting) {
            this.y += 5;
        } else if(this.isLeft && x <= map.width * 0.2) {
            map.scrollPos += 2;
        } else if(this.isRight && x >= map.width * 0.8) {
            map.scrollPos -= 2; // negative for moving against the background
        } else {
            //change character position
            if (this.isLeft && this.isFalling) {
                this.x = max(0, this.x - 2);
            } else if (this.isRight && this.isFalling) {
                this.x = min(map.width, this.x + 2);
            } else if (this.isLeft) {
                this.x = max(0, this.x - 2);
                if (!this.isPlummeting) {
                    this.y = max(map.floorPos_y - 5, this.y - 5);
                }
            } else if (this.isRight) {
                this.x = min(map.width, this.x + 2);
                if (!this.isPlummeting) {
                    this.y = max(map.floorPos_y - 5, this.y - 5);
                }
            } else if (!this.isLeft && !this.isRight && !this.isFalling && !this.isPlummeting) {
                this.y = map.floorPos_y;
            }
        }

        // Update real position of gameChar for collision detection.
        this.world_x = this.x - map.scrollPos;

        this.checkFlagpole();
        this.makeLightning();
        this.checkFire();
        this.checkPlayerDie();
    };
    
    this.checkCollectable = function() {
        for (var i = 0; i < map.collectables.items.length; i++) {
            if (!map.collectables.items[i].isFound && dist(map.collectables.items[i].x, map.collectables.items[i].y, this.world_x, this.y) <= map.collectables.items[i].size + 20) {  
                map.collectables.items[i].isFound = true;
                ascendingEventBus.increaseScore();
                this.flashCountdown = this.LIGHNING_DURATION;
            }  
        }
    };
    
    this.checkCanyon = function(canyon) {
        for (var i = 0; i < map.canyons.items.length; i++) {
            var canyon = map.canyons.items[i];
            if (this.world_x > canyon.x + canyon.width / 2 - canyon.width / 2 * (map.floorPos_y - 100) / (map.height - 100) + 15
            && this.world_x < canyon.x + canyon.width / 2 + canyon.width / 2 * (map.floorPos_y - 100) / (map.height - 100) - 15
            && this.y >= map.floorPos_y - 5) {
                this.isPlummeting = true;
                break;
            }
        }

    };

    this.checkFlagpole = function() {
        if (!map.flagpole.isReached) {
            var flagpoleDistance = abs(map.flagpole.x - this.world_x);
            if (this.world_x > map.flagpole.x && flagpoleDistance < 50) {
                map.flagpole.isReached = true;
            }
        }
    };
    
    this.checkPlayerDie = function () {
        if (this.y >= map.height) {
            ascendingEventBus.decreaseLives();
            return;
        }
        for (var i = 0; i < map.enemies.items.length; i++) {
            if (!map.enemies.items[i].isDead && abs(map.enemies.items[i].x - this.world_x) < 40) {
               ascendingEventBus.decreaseLives();
               return;
            }
        }
    };
    
    this.makeLightning = function() {
        if (this.flashCountdown >= 0) {
            fill(0,0,0,220);
            rect(0, 0, 1024, 576);
            
            if (this.flashCountdown == this.LIGHNING_DURATION) {
                if (this.lightning) {
                    this.lightning.remove();
                    this.lightning = null;
                }
                this.lightning = createImg('images/lightning.gif');
                this.lightning.position(width/3, 0) 
            } else if (this.flashCountdown == round(this.LIGHNING_DURATION * 7/8)) {
                ascendingEventBus.thunder();
            } else if (this.flashCountdown == 0) {
                if (this.lightning) {
                    this.lightning.remove();
                    this.lightning = null;
                }
            }
            
            this.flashCountdown--;
        }
    };
    
    this.checkFire = function() {
        if (this.throwFire && (this.isLeft || this.isRight)) {
            
            var targetEnemy;
            if (this.isLeft) {
                for (var i = 0; i < map.enemies.items.length; i++) {
                    if (map.enemies.items[i].x < this.world_x && (!targetEnemy || (this.world_x - map.enemies.items[i].x) < (this.world_x - targetEnemy.x) ) && !map.enemies.items[i].isDead) {
                        targetEnemy = map.enemies.items[i];
                    }
                }
            } else if (this.isRight) {
                for (var i = 0; i < map.enemies.items.length; i++) {
                    if (map.enemies.items[i].x > this.world_x && (!targetEnemy || (map.enemies.items[i].x - this.world_x) < (targetEnemy.x - this.world_x) ) && !map.enemies.items[i].isDead) {
                        targetEnemy = map.enemies.items[i];
                    }
                }     
            }
            
            if (this.fireImg) {
                this.fireImg.remove();
            }

            this.fireImg = createImg('images/fire.gif?v='+frameCount);
            if (this.isLeft) {
                this.fireImg.position(this.x - 540, this.y - 230);
                this.fireImg.style("transform: scaleX(-1);");
            } else if (this.isRight) {
                this.fireImg.position(this.x + 40, this.y - 230); 
            }     
            
            if (targetEnemy && abs(targetEnemy.x - this.world_x) <= 450) {
                this.fireImg.style("height: 300px; width: " + abs(targetEnemy.x - this.world_x) / 450 * 500 + "px;");
                if (this.isLeft) {
                    this.fireImg.position(this.x - 540 + 500 - abs(targetEnemy.x - this.world_x) / 450 * 500, this.y - 230);
                }
                targetEnemy.die(abs(targetEnemy.x - this.world_x));
                ascendingEventBus.increaseScore();
            }
            
            this.throwFire = false;
        }
    };
    
    this.finish = function() {
        if (this.lightning) {
            this.lightning.remove();
            this.lightning = null; 
        }
    };
    
    
    this.keyPressed = function(keyCode) {
        if (keyCode == 65) {
            self.isLeft = true;
        } else if (keyCode == 68) {
            self.isRight = true;
        } else if (keyCode == 32) {
            if (self.y >= map.floorPos_y - 5) {
                self.y = map.floorPos_y - 100;
                jumpSound.play();
            }
        } else if (keyCode == 70) {
            self.throwFire = true;
        }

    };

    this.keyReleased = function(keyCode) {
        if (keyCode == 65) {
            self.isLeft = false;
        } else if (keyCode == 68) {
            self.isRight = false;
        }   
    };
}

