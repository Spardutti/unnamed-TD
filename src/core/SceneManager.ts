import Phaser from 'phaser';
import { SceneKeys, type SceneData, type SceneTransitionData } from '../scenes/types/SceneTypes';

/**
 * Scene management and transitions for the Tower Defense game
 */
export class SceneManager extends Phaser.Events.EventEmitter {
  private game: Phaser.Game;
  private currentScene: SceneKeys | null = null;

  constructor(game: Phaser.Game) {
    super();
    this.game = game;
  }

  /**
   * Transition to a new scene
   */
  public transitionTo(sceneKey: SceneKeys, data?: SceneData): boolean {
    if (!this.game.scene.getScene(sceneKey)) {
      console.warn(`Scene ${sceneKey} not found`);
      return false;
    }

    // Emit transition event
    const transitionData: SceneTransitionData = {
      from: this.currentScene,
      to: sceneKey,
      ...(data !== undefined && { data })
    };
    this.emit('scene-transition', transitionData);

    // Stop current scene and start new one
    if (this.currentScene) {
      this.game.scene.stop(this.currentScene);
    }

    this.game.scene.start(sceneKey, data);
    this.currentScene = sceneKey;

    return true;
  }

  /**
   * Get current active scene key
   */
  public getCurrentScene(): SceneKeys | null {
    return this.currentScene;
  }

  /**
   * Check if scene exists
   */
  public hasScene(sceneKey: SceneKeys): boolean {
    return this.game.scene.getScene(sceneKey) !== null;
  }
}