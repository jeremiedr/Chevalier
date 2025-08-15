let level1 = [
	'                                                                           ',
	'                   c  S                                                    ',
	'     f            PPPPPPP             b                       FF           ',
	'    PPP                    F E       PPPPP               PPPPPPPPPPP       ',
	'                           ggggg                p                          ',
	'       c               F  ddddddd                                          ',
	'      PPP             PPP               g      PPP     c                   ',
	'                          b  S  f       dg            PPP                  ',
	' b   fff   F         ggggggggggggggg    ddg                                ',
	'ggggggggggggg       gddddddddddddddd    dddg             S        F        ',
	'ddddddddddddd       ddddddddddddddddg   ddddgggggggggggggggggggggggggg     ',
	'ddddddddddddd       dddddddddddddddddg  dddddddddddddddddddddddddddddd     ',
	'ddddddddddddd       ddddddddddddddddd   dddddddddddddddddddddddddddddd     ',
	'ddddddddddddd       dddddddddddddccc     cccdddddddddddddddddddddddddd     ',
	'ddddddddddddd       dddddddddddddgggggggggggddddddddddddddddddddddddddddddd',

]

let level2 = [
	'                             E  F                                          ',
	'                           rrrrrr                                        c ',
	'                   p       S cc                                            ',
	'                    F     rrrrrrrr            ccc                          ',
	'                 rrrrr                      r rrrr                         ',
	'                                        rr rR                S c F         ',
	'         B S                       rr rrR                   rrrrrrr        ',
	'       rrrrrr                                                              ',
	'                                                                     M     ',
	'                                                                           ',
	'   S   B                                                                   ',
	'crrrrrrrrrr  rrrr   B         p            p                    p          ',
	'rRRRRRRRRRR  RRRRrrrrrrrFccccc ccc             B   S    M            F     ',
	'RRRRRRRRRRR  RRRRRRRRRRRrrrrrrrrrrrrrr   rrrrrrrrrrrrrrrrrr  rrrrrrrrrrrrrr',
	'RRRRRRRRRRR  RRRRcccF                    RRRRRRRRRRRRRRRRRR  RRRRRRRRRRRRRR',
	'RRRRRRRRRRR  RRRRrrrrrrrrrrrrrrrrrrrrrrrRRRRRRRRRRRRRRRRRRR  RRRRRRRRRRRRRR',
	'RRRRRRRRRRR  RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR  RRRRRRRRRRRRRR',

]

let level3 = [
	'                                                 p                                       ',
	'                                                   F                                     ',
	'                                              sssssss                                    ',
	'                                        c          s                                     ',
	'                                  p    sss         D                                     ',
	'                                  S            s   D                 p                   ',
	'                               ssssss         sD   Ds                  S                 ',
	'                      p                      sDD  DDDs             ssssss                ',
	'                          S                 sDDDD  DDDs                           S      ',
	'                     sssssss               sDDDDcccDDDDs                      sssssssssss',
	'                                          sDDDDDcccDDDDDs  S        cc     sssDDDDDDDDDDD',
	'  F                  S       S     ccc   sDDDDDDDDDDDDDDDsssss  sssssssssssDDDDDDDDcDDDDD',
	'sssssssssssssssssssssssss  ssssssssssssssDDDDDD  ccFDDDDDDDDDD  DDDDDDDDDDDDDDDDDDDcDDDDD',
	'DDDDDDDDDDDDDDDDDDDDDDDDD  DDDDDDDDDDDDDDDDDDDD  DDDDDDDDDDc      DDDDDDDDDDDDDDDDDcDDDDD',
	'DDDDF        ccccc                          S       cccDDDDDDDDD                S ccFDDDD',
	'DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD',
]

let levels = [level1, level2, level3]

function preload() {
	playerImage = loadImage('assets/sprites/knight.png');
	worldImage = loadImage('assets/sprites/world_tileset.png');
	platformsImage = loadImage('assets/sprites/platforms.png');
	coinsImage = loadImage('assets/sprites/coin.png');
	slime_greenImage = loadImage('assets/sprites/slime_green.png');
	slime_purpleImage = loadImage('assets/sprites/slime_purple.png');

	jumpSound = loadSound('assets/sounds/jump.wav');
	coinSound = loadSound('assets/sounds/coin.wav');
	eatSound = loadSound('assets/sounds/power_up.wav');
}


function setup() {

	new Canvas(innerWidth / 4, innerHeight / 4, 'pixelated x4');

	box = new Sprite();
	box.x = 500
	box.y = 10
	box.rotationLock = true;
	box.color = 'red';
	box.width = 11;
	box.height = 12;
	box.anis.offset.y = -4;
	box.spriteSheet = playerImage;
	box.addAnis({
		idle: { w: 32, h: 32, col: 0, row: 0, frames: 4, framesDelay: 150 },
		run: { w: 32, h: 32, col: 0, row: 2, frames: 16 },
		hit: { w: 32, h: 32, col: 0, row: 6, frames: 4 },
		dash: { w: 32, h: 32, col: 0, row: 5, frames: 8, frameDelay:2 },
	});
	box.debug = false;
	box.coins = 0;
	box.vies = 3;

	slimes = new Group();
	slimes.x = 650
	slimes.y = 10
	slimes.w = 12;
	slimes.h = 14;
	slimes.tile = 'S'
	slimes.spriteSheet = slime_greenImage;
	slimes.anis.offset.y = -4;
	slimes.rotationLock = true
	slimes.addAnis({
		idle: { w: 24, h: 24, col: 0, row: 1, frames: 4 },
		spawn: { w: 24, h: 24, col: 0, row: 0, frames: 4 },
		hurt: { w: 24, h: 24, col: 0, row: 2, frames: 4 },
	})
	for (let slime of slimes){
	slime.changeAni('idle');
	}


	grass = new Group();
	grass.collider = 'static'
	grass.w = 16;
	grass.h = 16;
	grass.spriteSheet = worldImage;
	grass.addAni({ col: 0, row: 0, w: 16, h: 16 })
	grass.tile = 'g';

	sand = new Group();
	sand.collider = 'static'
	sand.w = 16;
	sand.h = 16;
	sand.spriteSheet = worldImage;
	sand.addAni({ col: 4, row: 0, w: 16, h: 16 })
	sand.tile = 's';

	Sand = new Group();
	Sand.collider = 'static'
	Sand.w = 16;
	Sand.h = 16;
	Sand.spriteSheet = worldImage;
	Sand.addAni({ col: 4, row: 1, w: 16, h: 16 })
	Sand.tile = 'D';


	rock = new Group();
	rock.collider = 'static'
	rock.w = 16;
	rock.h = 16;
	rock.spriteSheet = worldImage;
	rock.addAni({ col: 2, row: 0, w: 16, h: 16 })
	rock.tile = 'r';

	Rock = new Group();
	Rock.collider = 'static'
	Rock.w = 16;
	Rock.h = 16;
	Rock.spriteSheet = worldImage;
	Rock.addAni({ col: 2, row: 1, w: 16, h: 16 })
	Rock.tile = 'R';

	dirt = new Group();
	dirt.collider = 'static'
	dirt.w = 16;
	dirt.h = 16;
	dirt.spriteSheet = worldImage;
	dirt.addAni({ col: 0, row: 1, w: 16, h: 16 })
	dirt.tile = 'd';
	dirt.friction = 1

	

	sign = new Group();
	sign.collider = 'none'
	sign.w = 16;
	sign.h = 16;
	sign.spriteSheet = worldImage;
	sign.addAni({ col: 8, row: 3, w: 16, h: 16 })
	sign.tile = 'E';
	sign.message1 = 'RAMMASSEZ TOUS LES COINS POUR FINIR LE NIVEAU'

	bush = new Group();
	bush.collider = 'none'
	bush.w = 16;
	bush.h = 16;
	bush.spriteSheet = worldImage;
	bush.addAni({ col: 1, row: 3, w: 16, h: 16 })
	bush.tile = 'b';

	Bush = new Group();
	Bush.collider = 'none'
	Bush.w = 16;
	Bush.h = 16;
	Bush.spriteSheet = worldImage;
	Bush.addAni({ col: 5, row: 6, w: 16, h: 16 })
	Bush.tile = 'B';

	flower = new Group();
	flower.collider = 'none'
	flower.w = 16;
	flower.h = 16;
	flower.spriteSheet = worldImage;
	flower.addAni({ col: 1, row: 6, w: 16, h: 16 })
	flower.tile = 'f';

	palmtree = new Group();
	palmtree.collider = 'none'
	palmtree.w = 16 * 2;
	palmtree.h = 16 * 4;
	palmtree.spriteSheet = worldImage;
	palmtree.addAni({ col: 1.25, row: 1, w: 16 * 2, h: 16 * 4 })
	palmtree.tile = 'p';

	platforms = new Group();
	platforms.collider = 'static'
	platforms.w = 16;
	platforms.h = 16;
	platforms.spriteSheet = platformsImage;
	platforms.addAni({ col: 0, row: 0, w: 16, h: 16 })
	platforms.tile = 'P';
	platforms.friction = 1;

	coins = new Group();
	coins.collider = 'none'
	coins.w = 16;
	coins.h = 16;
	coins.spriteSheet = coinsImage;
	coins.addAni({ col: 0, row: 0, w: 16, h: 16, frames: 12 })
	coins.tile = 'c';

	fruits = new Group();
	fruits.collider = 'none'
	fruits.w = 16;
	fruits.h = 16;
	fruits.spriteSheet = worldImage;
	fruits.addAni({ col: 4, row: 8, w: 16, h: 16 })
	fruits.tile = 'F';

	ice = new Group();
	ice.collider = 'static'
	ice.w = 16;
	ice.h = 16;
	ice.spriteSheet = worldImage;
	ice.addAni({ col: 6, row: 2, w: 16, h: 16 })
	ice.tile = 'i';
	ice.friction = 0.01

	Mushroom = new Group();
	Mushroom.collider = 'static'
	Mushroom.w = 16;
	Mushroom.h = 16;
	Mushroom.spriteSheet = worldImage;
	Mushroom.addAni({ col: 7, row: 8, w: 16, h: 16 })
	Mushroom.tile = 'M';


	tiles = new Tiles(levels[0], 0, 0, 16, 16);

	world.gravity.y = 9.81;

	btn = createButton('PLAY');
	btn.position(innerWidth / 2 - 200 / 2, innerHeight / 2 - 100 / 2);
	btn.size(300, 150);

	btn.mousePressed(() => {
		loop();
		btn.remove();
	})
	noLoop();

}

let currentLevel = 0
function changeLevel(){
	if (currentLevel >= levels.length-1){
		youWin();
	}


	currentLevel++
	tiles.remove();
	tiles = new Tiles(levels[currentLevel], 0, 0, 16, 16,);
	box.x = 500
	box.y = 10
}

function draw() {
	background(120, 200, 255);

	if (coins.length <= 0) {
		changeLevel();
	}

	for (let slime of slimes){if (!box.overlapping(bush)) {
		slime.moveTowards(box.x, undefined, 0.01);
		}
	}
	

	for (let slime of slimes){
		if (slime.colliding(tiles) && random() < 0.008) {
			slime.vel.y = -5.25
		}
	

		if (box.collides(slime)) {
			box.moveAway(slime, 0.5);

			slime.moveAway(box, 0.75);
			box.changeAni('hit');
			setTimeout(() => box.changeAni('idle'), 500);

			box.vies = box.vies - 1;

		}
	}

	camera.x = box.x
	camera.y = box.y - 50

	if (kb.pressing('left')) {
		box.vel.x = -2;
		box.mirror.x = true
		box.changeAni('run');
	} else if (kb.pressing('right')) {
		box.vel.x = 2;
		box.mirror.x = false;
		box.changeAni('run');
	} else {
		if (box.ani.name != 'hit' && box.ani.name != 'dash') {
			box.changeAni('idle');

		}

	}
	if (kb.presses('y')) {
		box.vel.x = box.mirror.x ? -6 : 6;
		box.changeAni('dash');
		setTimeout(() => box.changeAni('idle'), 500);

	}

	if (kb.presses ('space')) {
		shoot();
	}



	if (kb.presses('up') && box.colliding(tiles)) {
		box.vel.y = -4.5;
		jumpSound.play();

	}

	if (box.colliding(Mushroom)) {
		box.vel.y = -7;
		jumpSound.play();
	}


	for (let fruit of fruits) {
		if (box.overlaps(fruit)) {
			fruit.remove();
			box.vies = box.vies + 1
			eatSound.play();
		}
	}

	for (let coin of coins) {
		if (box.overlaps(coin)) {
			coin.remove();
			box.coins = box.coins + 1
			coinSound.play();
		}
	}

}

function postProcess() {
	textAlign(LEFT);
	text('coins: ' + box.coins, 5, 12)

	text('vies: ' + box.vies, 5, 22)

	if (box.overlapping(sign)) {
		textAlign(CENTER);
		text(sign.message1, width / 2, height / 2 + 20);
	}

	if(box.y > 1000) {
		gameOver();
	}

	if (box.vies<= 0) {
		gameOver ();
	}


}

function shoot() {
	const p = new Sprite();
	p.x = box.x + (box. mirror.x ? -2 : 2);
	p.y = box.y;
	p.vel.x = box.mirror.x ? -8 : 8;

	p.d = 3;

	 p.collides(tiles, () => {
	 	setTimeout(() => p.remove(), 1000)
	 });


	 for (let slime of slimes){
	 p.collides(slime, async() => {
		slime.moveAway(p,1);
		await slime.changeAni('hurt');
		await delay(400);
		slime.remove();
		
	 })
	}

}

function gameOver() {

	fill(0)
	rect(0, 0, width, height)

	fill(255, 100, 100)
	textSize(16)
	textAlign(CENTER);
	text('GAME OVER', width/2, height/2);
	noLoop();

}

function youWin() {

	fill(0)
	rect(0, 0, width, height)

	fill(100, 255, 100)
	textSize(16)
	textAlign(CENTER);
	text('YOU WIN', width/2, height/2);
	noLoop();

}
