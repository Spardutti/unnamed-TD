    import Phaser from 'phaser';

    class MyScene extends Phaser.Scene {
      constructor() {
        super('MyScene');
      }

      preload() {
        // Load assets here
      }

      create() {
        this.add.text(100, 100, 'Hello Phaser with Vite & TS!', { fontSize: '32px', color: '#ffffff' });
      }

      update() {
        // Game logic updates here
      }
    }

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      scene: MyScene,
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 200, x: 0 }
        }
      }
    };

    new Phaser.Game(config);