# Core Workflows

## Tower Placement Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant Input as InputSystem
    participant UI as UISystem
    participant Tower as TowerSystem
    participant Grid as GameGrid
    participant Economy as EconomySystem
    participant Audio as AudioSystem
    
    U->>Input: Click tower in selection panel
    Input->>UI: Tower selection event
    UI->>UI: Set placement mode
    UI->>U: Show placement cursor
    
    U->>Input: Hover over grid position
    Input->>Grid: Check tile validity
    Grid->>UI: Return placement status
    UI->>U: Show range preview (green/red)
    
    U->>Input: Click to place tower
    Input->>Grid: Validate final placement
    Grid->>Economy: Check gold availability
    Economy->>Tower: Create tower if affordable
    
    alt Placement successful
        Tower->>Grid: Reserve tile
        Tower->>Economy: Deduct gold cost
        Tower->>UI: Update tower display
        Tower->>Audio: Play placement sound
        Audio->>U: Audio feedback
        UI->>U: Clear placement mode
    else Placement failed
        Tower->>UI: Show error message
        UI->>U: Display failure reason
    end
```

## Enemy Wave Combat Workflow

```mermaid
sequenceDiagram
    participant Wave as WaveSystem
    participant Enemy as EnemySystem
    participant Grid as GameGrid
    participant Tower as TowerSystem
    participant Combat as CombatSystem
    participant Economy as EconomySystem
    participant UI as UISystem
    
    Wave->>Enemy: Spawn enemy at path start
    Enemy->>Grid: Get next path waypoint
    Grid->>Enemy: Return movement target
    
    loop Enemy movement
        Enemy->>Enemy: Move toward waypoint
        Tower->>Enemy: Detect enemy in range
        Tower->>Combat: Request attack on target
        Combat->>Combat: Calculate damage
        Combat->>Enemy: Apply damage
        
        alt Enemy defeated
            Enemy->>Economy: Award gold/XP
            Economy->>UI: Update resource displays
            Enemy->>Enemy: Remove from game
        else Enemy reaches base
            Enemy->>Economy: Reduce base HP
            Economy->>UI: Update HP display
            alt Base HP <= 0
                Economy->>Wave: Trigger game over
                Wave->>UI: Show defeat screen
            end
        end
    end
    
    Wave->>Wave: Check wave completion
    alt All enemies defeated
        Wave->>UI: Show wave complete
        Wave->>Wave: Start next wave timer
    end
```
