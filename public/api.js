async function getDungeons() {
  const response = await fetch("/api/dungeons");
  if (!response.ok) {
    throw new Error("Could not load dungeons.");
  }
  return await response.json();
}

async function getDungeonById(id) {
  const response = await fetch(`/api/dungeons/${id}`);
  if (!response.ok) {
    throw new Error("Could not load dungeon details.");
  }
  return await response.json();
}
