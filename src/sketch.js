/*

The Game Project

1.Add advanced graphics
  - added dynamic main menu scene (using gif images)
  - added random map generation
  - added moving clouds
  - added bubbles over the canyons
  - added rotating and moving up/down collectable items
  - added lightning and thunder when collecting collectable items (using gif images)
  - made character levitate instead of just walking
  
  Random map generation has a lot of pitfalls, was difficult to test and find most of them. Also p5 doesn't support gifs natively, so it was difficult to imitate native p5 images using just HTML img elements.
  Practised working with rendering complex moving objects, rendering moving gifs with p5.

2. Add sound
  - added menu theme
  - added game theme
  - added victory theme
  - added game over theme
  - added jump sound
  - added thunder sound
  
  The most difficult part was to correctly implement starting/finishing playing music betwenn different states.
  Learned to work with audio in js. The new moment for me was that Chrome requires user interaction in order to start playing audio.

3. Create enemies
   - added moving Zombie enemies (using gif images)
   - added Fire to eleminate those enemies (Press F) (using gif images)
   
   The most difficult part was to implement enemies using GIFs due to lack of GIF support in p5. Also an implementation of Fire took some time.
   Practised working with rendering moving gifs with p5, implementing Fire logic.
*/

var game = new Game();

function preload() {
    game.preload();
}

function setup() {
	game.init();
}

function draw() {
    game.draw();
}

function keyPressed() {
    game.keyPressed();
}

function mouseClicked() {
    game.mouseClicked();
}

function keyReleased() {  
    game.keyReleased();
}