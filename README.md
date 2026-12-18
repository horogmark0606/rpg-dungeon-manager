# RPG Dungeon Manager

A team-built single-page web application for managing an RPG party. Players can inspect characters, explore dungeons, complete quests, purchase equipment, trigger random events, and take part in turn-based combat.

The project demonstrates a full browser-to-server workflow using vanilla JavaScript, an Express REST API, and a structured JSON game-data model.

## Demo

[Watch the project demo video](public/videos/dungeon_rpg_web.mp4)

## Features

- **Dashboard** with party gold, average level, hero count, active quests, and world previews
- **Character management** with class, combat statistics, skills, and inventory details
- **Dungeon exploration** with difficulty, required level, enemy lists, and boss information
- **Turn-based combat** that applies attack and defence calculations and records combat events
- **Quest completion** that awards gold, XP, and inventory items while preventing duplicate completion
- **Random events** that modify a selected character's HP, mana, and gold without allowing negative values
- **Shop** with stock validation, gold checks, and inventory updates after a purchase
- **World reset** that restores the original game state without restarting the server
- **API error handling** with readable frontend messages and `404` responses for missing records

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | HTML, CSS, vanilla JavaScript, DOM manipulation, Fetch API |
| Backend | Node.js, Express |
| Data model | JSON |
| Development approach | REST API, modular client-side feature files, Git collaboration |

## Architecture

```text
Browser UI
  |
  | Fetch API requests
  v
Express REST API
  |
  | reads and updates game state
  v
In-memory JSON game data
```

The Express server serves the static frontend from `public/` and exposes endpoints for characters, dungeons, quests, events, items, shop operations, and resetting the game world.

> **Note:** Game data is stored in memory for this project. Changes last while the server is running and can be restored with the World Reset action or by restarting the server.

## Project Structure

```text
.
├── public/
│   ├── index.html                  # Single-page application shell
│   ├── api.js                      # Shared Fetch API functions and error handling
│   ├── characters.js               # Character and inventory views
│   ├── dungeons.js                 # Dungeon and enemy views
│   ├── combat.js                   # Client-side turn-based combat flow
│   ├── quests.js                   # Quest interaction and rewards
│   ├── shop.js / buy.js             # Shop rendering and purchase flow
│   ├── events.js                   # Random event UI
│   ├── dashboard.js                # Dashboard calculations and rendering
│   ├── style.css                   # Application styling
│   ├── images/ and assets/         # UI and dungeon artwork
│   └── videos/                     # Project demo video
├── data.json                       # Characters, dungeons, quests, items, shop, and event data
├── server.js                       # Express server and REST endpoints
└── TASK.md                         # Original project brief
```

## Getting Started

### Prerequisites

- Node.js 18 or later

### Run locally

1. Clone the repository and enter the project directory.

   ```bash
   git clone https://github.com/horogmark0606/rpg-dungeon-manager.git
   cd rpg-dungeon-manager
   ```

2. Install dependencies.

   ```bash
   npm install
   ```

3. Start the server.

   ```bash
   node server.js
   ```

4. Open [http://localhost:8080](http://localhost:8080) in a browser.

## Gameplay Guide

1. Review the party on the **Dashboard**.
2. Select a hero in **Characters** to inspect stats, skills, and inventory.
3. Choose a character in **Dungeons** before entering a dungeon; the selected hero must meet its required level.
4. Use **Quests** to award gold, XP, and items to an eligible hero.
5. Visit the **Shop** to buy available items with a selected character's gold.
6. Trigger **Random Events** to apply a chance outcome to a character.
7. Use **World Reset** to restore the initial demo state.

## API Overview

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/characters` | Lists all characters |
| `GET` | `/api/characters/:id` | Returns a character by ID |
| `GET` | `/api/characters/:id/inventory` | Returns a character's inventory with item details |
| `GET` | `/api/dungeons` | Lists all dungeons |
| `GET` | `/api/dungeons/:id` | Returns a dungeon and its enemy count |
| `GET` | `/api/dungeons/:id/enemies` | Lists enemies assigned to a dungeon |
| `GET` | `/api/enemies` | Lists all enemies |
| `GET` | `/api/quests` | Lists all quests |
| `POST` | `/api/quests/complete` | Completes a quest for an eligible character |
| `GET` | `/api/events/random` | Returns a random event |
| `POST` | `/api/events/apply` | Applies an event to a character |
| `GET` | `/api/items` | Lists all items |
| `GET` | `/api/shop` | Lists shop stock and prices |
| `POST` | `/api/shop/buy` | Purchases a shop item for a character |
| `POST` | `/api/reset` | Restores the original game state |

## Example API Request

Complete a quest for a selected character:

```http
POST /api/quests/complete
Content-Type: application/json

{
  "characterId": 1,
  "questId": 1
}
```

## Learning Outcomes

- Designing and consuming REST APIs with JavaScript
- Modelling relationships between characters, quests, dungeons, items, and inventories
- Implementing client-side state and turn-based game logic
- Validating user actions on the server before updating game state
- Handling API failures with `response.ok`, `try...catch`, and visible error messages
- Collaborating on a shared Git repository with modular feature ownership

## Future Improvements

- Persist game state in PostgreSQL instead of memory
- Add authentication and separate player accounts
- Move combat resolution to the server to prevent client-side state tampering
- Add automated tests for API endpoints and game rules
- Add character levelling, skills with mana costs, and boss rewards
- Add CI checks for formatting and tests
