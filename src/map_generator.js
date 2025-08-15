function MapGenerator(
    width, 
    height,
    floorPos_y,
    treesAmount,
    cloudsAmount,
    mountainsAmount,
    collectablesAmount,
    canyonsAmount,
    enemiesAmount,
    characterStart_x
    ) {
        
        
    function isIntersection(x1, x2, x3, x4) {
        return x1 <= x3 && x2 >= x3 || x1 >= x3 && x1 <= x4;
    }
        
    this.generate = function() {
        
        //TREES
        var trees = [];
        for (var i = 0; i < treesAmount; i++) {
            trees[i] = new Tree(random(-2000, 2000), floorPos_y);
        }
        trees = new Trees(trees);
        
        //CLOUDS
        var clouds = [];
        for (var i = 0; i < cloudsAmount; i++) {
            clouds[i] = new Cloud(random(-2000, 2000), random(50, 200), random(1, 2));
        }
        clouds = new Clouds(clouds);
        
        //MOUNTAINS
        var mountains = [];
        for (var i = 0; i < mountainsAmount; i++) {
            mountains[i] = new Mountain(random(-2000, 2000), floorPos_y, random(100, 200), random(200, 400));
        }
        mountains = new Mountains(mountains);
        
        //COLLECTABLES
        var collectables = [];
        for (var i = 0; i < collectablesAmount; i++) {
            collectableSize = random(20, 60);
            collectableXpos = random(-2000, 2000);
            while (collectables.find(function(collectable){ return isIntersection(collectable.x - collectable.size / 2, collectable.x + collectable.size / 2, collectableXpos - collectableSize / 2, collectableXpos + collectableSize / 2) }) 
                  || abs(characterStart_x - collectableXpos) < collectableSize + 30) {
                collectableSize = random(20, 60);
                collectableXpos = random(-2000, 2000);
            }
            collectables[i] = new Collectable(collectableXpos, floorPos_y - collectableSize - 3, collectableSize, floorPos_y);
        }
        collectables = new Collectables(collectables);
        
        //CANYONS
        var canyons = [];
        for (var i = 0; i < canyonsAmount; i++) {
            var canyonXpos = random(-2000, 2000);
            var canyonWidth = random(50, 160);

            while (trees.items.find(function(tree) { return isIntersection(tree.x, tree.x + 20, canyonXpos, canyonXpos + canyonWidth); }) 
                   || mountains.items.find(function(mountain) { return isIntersection(mountain.x, mountain.x + 1.4 * mountain.width, canyonXpos, canyonXpos + canyonWidth); }) 
                   || canyons.find(function (canyon) { return isIntersection(canyon.x, canyon.x + canyon.width, canyonXpos, canyonXpos + canyonWidth); })
                   || collectables.items.find(function(collectable){ return isIntersection(collectable.x - collectable.size / 2, collectable.x + collectable.size / 2, canyonXpos, canyonXpos + canyonWidth) })
                   || characterStart_x > canyonXpos && canyonXpos + canyonWidth > characterStart_x) {
                canyonXpos = random(-2000, 2000);
                canyonWidth = random(50, 200);
            }

            canyons[i] =  new Canyon(canyonXpos, floorPos_y, canyonWidth);
        }
        canyons = new Canyons(canyons);
        
        //ENEMIES
        var enemies = [];
        for (var i = 0; i < enemiesAmount; i++) {
            var enemyX = random(-2000, 2000);
            while (canyons.items.find(function (canyon) { return isIntersection(canyon.x, canyon.x + canyon.width, enemyX, enemyX + 80); })
                   || abs(enemyX - characterStart_x) < 500) {
                enemyX = random(-2000, 2000);
            }

            enemies.push(new Enemy(enemyX, floorPos_y, canyons));
        } 
        enemies = new Enemies(enemies);
        
        //FLAGPOLE
        var flagpole = new Flagpole(2200, floorPos_y);
        
        return new Map(
            width, 
            height,
            floorPos_y,
            trees,
            clouds,
            mountains,
            collectables,
            canyons,
            enemies,
            flagpole
        );
    }
}