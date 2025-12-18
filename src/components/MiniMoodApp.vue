<template>
  <div class="mood-app">
    <h2>Today's Mood</h2>
    <p class="mood-text">{{ mood }}</p>

    <div class="mood-buttons">
      <button @click="setMood('😊 happy')">😊</button>
      <button @click="setMood('😌 calm')">😌</button>
      <button @click="setMood('🥹 emotional')">🥹</button>
      <button @click="setMood('😴 tired')">😴</button>
      <button @click="setMood('💖 loved')">💖</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "MiniMoodApp",
  data() {
    return {
      mood: "click an emoji ✨"
    }
  },
  methods: {
    setMood(newMood) {
      this.mood = newMood
    }
  }
}
</script>

<style scoped>
.mood-app {
  text-align: center;
}

.mood-app h2 {
  color: #3a6351;
  margin-bottom: 10px;
}

.mood-text {
  font-size: 18px;
  margin-bottom: 15px;
  color: #3a6351;
}

.mood-buttons button {
  font-size: 22px;
  margin: 5px;
  padding: 8px 12px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  background: #ffd1dc;
  transition: transform 0.2s ease;
}

.mood-buttons button:hover {
  transform: scale(1.2);
  background: #a8e6cf;
}
</style>
