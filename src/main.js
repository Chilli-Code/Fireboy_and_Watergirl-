import Phaser from 'phaser';

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 244,
    backgroundColor: '#1d212d',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: true
        }
    },
    scene: {
        preload,
        create,
        update
    }
};

const game = new Phaser.Game(config);

function preload() {
    this.load.image('floorbricks', 'assets/scenery/floorbricks.png');
}

function create() {
    // Crear el grupo estático para el suelo
    this.floor = this.physics.add.staticGroup();

    // Añadir baldosas del suelo
    this.floor.create(0, config.height - 16, 'floorbricks')
        .setOrigin(0, 0.5)
        .refreshBody();
            this.floor.create(300, config.height - 16, 'floorbricks')
        .setOrigin(0, 0.5)
        .refreshBody();

    this.floor.create(150, config.height - 16, 'floorbricks')
        .setOrigin(0, 0.5)
        .refreshBody();
}

function update() {
    // Lógica del juego frame a frame
}
