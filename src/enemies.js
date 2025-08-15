function Enemy(x, y, canyons) {
    this.x = x;
    this.y = y;
    this.enemyImage = createImg('images/enemy.gif');
    this.enemyImage.style("width: 80px; height: 100px;");
    this.direction = round(random(0, 1)) * 2 - 1;
    this.allowedPathDistance = random (500, 1000);
    this.currentPathDistance = 0;
    this.isDead = false;
    this.draw = function(scrollPos) {
        if (this.isDead) {
            if (this.enemyImage) {
                this.enemyImage.remove();
                this.enemyImage = null;
            }
            return;
        }
        
        
        if (this.direction === 1) {
            this.x++;
        } else {
            this.x--;
        }
        this.currentPathDistance++;
        
        var enemyX = this.x;
        
        if (this.currentPathDistance > this.allowedPathDistance) {
            this.direction *= -1;
            this.currentPathDistance = 0;
        } else if (this.direction === 1 && canyons.items.find(function (canyon) { return abs(enemyX - canyon.x) < 50; })) {
            this.direction *= -1;
            this.currentPathDistance = 0;
        } else if (this.direction === -1 && canyons.items.find(function (canyon) { return abs(enemyX - (canyon.x + canyon.width)) < 5; })) {
            this.direction *= -1;
            this.currentPathDistance = 0;
        }
        
        this.enemyImage.style("transform: scaleX(" + this.direction + ");")
        this.enemyImage.position(this.x - 40 + scrollPos, this.y - 97);
        
        if (this.deathCoundown < 0) {
            this.isDead = true;
            return;
        }
        
        if (this.deathCoundown) {
           this.deathCoundown--; 
        }
        
    };
    this.die = function(distance) {
        this.deathCoundown = distance/450 * 40;
    }

}

function Enemies(enemies) {
    this.items = enemies;
    this.draw = function(scrollPos) {
        for(var i = 0; i < enemies.length; i++) {
            enemies[i].draw(scrollPos); 
        }
    };
}