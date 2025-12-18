<template>
  <div class="creative">
    <h1>My Space</h1>

    <div class="grid">
      <!-- RESUME CARD -->
      <section class="card resume-card">
        <h2>Resume</h2>
        <div v-if="!showResume" class="resume-preview">
          <p class="name">Mary Joyce D. Sumagang</p>
          <p class="subtitle">
            Computer Engineering Student
          </p>
          <button class="read-more" @click="showResume = true">Read more</button>
        </div>
      </section>

      <!-- HOBBIES -->
      <section class="card">
        <h2>Hobbies</h2>
        <div class="hobbies">
          <span>✈️ Traveling</span>
          <span>🎮 Gaming</span>
          <span>🎧 Music</span>
          <span>🎨 Designing</span>
          <span>🎬 Movies</span>
          <span>🐶 Walking My Dog</span>
        </div>
      </section>

      <!-- MINI APP -->
      <section class="card">
        <h2>Today’s Mood</h2>
        <p class="mood">{{ moodMessage }}</p>

        <div class="moods">
          <button @click="setMood('happy')">😊</button>
          <button @click="setMood('tired')">😴</button>
          <button @click="setMood('motivated')">🔥</button>
          <button @click="setMood('soft')">💗</button>
          <button @click="setMood('excited')">🤩</button>
          <button @click="setMood('chill')">😌</button>
          <button @click="setMood('sassy')">😏</button>
          <button @click="setMood('sleepy')">😪</button>
        </div>
      </section>
    </div>

    <!-- RESUME MODAL -->
    <div v-if="showResume" class="resume-modal">
      <div class="resume-card-full">
        <button class="close-btn" @click="showResume = false">✕</button>

        <div class="resume-full">
          <p class="section-title">Personal Information</p>
          <p>
            <strong>Name:</strong> Mary Joyce D. Sumagang<br />
            <strong>Address:</strong> Blk 1, Lot 22, Imelda St. Rebisco Rd., Nagkaisang Nayon, Novaliches, Quezon City<br />
            <strong>Contact No.:</strong> 09648959166<br />
            <strong>Email:</strong> maryjoycesumagang@gmail.com<br />
            <strong>Citizenship:</strong> Filipino<br />
            <strong>Birthdate:</strong> June 14, 2002<br />
            <strong>Religion:</strong> Born Again, Christian
          </p>

          <p class="section-title">Profile</p>
          <p>
            I have three years of hands-on experience from my diploma course, and as a graduating student in my bachelor’s degree, I’ve developed a versatile skill set. I’m passionate about innovation and eager to use my knowledge to contribute to an organization’s success.
          </p>

          <p class="section-title">Education</p>
          <p>
            <strong>Polytechnic University of the Philippines – Sta. Mesa, Manila</strong> (2023 – Present)<br />
            Bachelor of Science in Computer Engineering
          </p>
          <p>
            <strong>Polytechnic University of the Philippines – Sta. Mesa, Manila</strong> (2020 – 2023)<br />
            Diploma in Computer Engineering Technology
          </p>

          <p class="section-title">Internship</p>
          <p>
            <strong>Oriental Tin Can and Metal Sheet MFG.</strong> (May 2023 – September 2023)<br />
            Continuous Improvement Group Intern
            <ul>
              <li>Supported interdepartmental communication and documentation processes</li>
              <li>Assisted in organizing and tracking technical equipment and resources</li>
            </ul>
          </p>

          <p class="section-title">Work Experience</p>
          <p>
            <strong>VXI Global Holdings</strong> (August 2025 – November 2025)<br />
            Account Associate
            <ul>
              <li>Assisted customers with account-related concerns</li>
              <li>Handled account retention and cancellation requests</li>
              <li>Offered retention solutions and promotions</li>
              <li>Performed basic sales by presenting suitable products</li>
            </ul>
          </p>

          <p class="section-title">Projects</p>
          <p>
            <strong>Cloud-Based Smart Trash Bin with Monitoring System</strong><br />
            Developed a Cloud-Based Smart Trash Bin with a robotic sorting system and a monitoring system that sends notifications when bins are full.
          </p>
          <p>
            <strong>BREASY: Solar-Powered Portable Nebulizer with Health Monitoring App</strong><br />
            Working on a thesis study combining nebulizer, solar power, and a mobile app for asthma relief and health tracking.
          </p>

          <p class="section-title">Training</p>
          <p>
            <strong>Computer System Servicing NCII (TESDA)</strong>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CreativeView",
  data() {
    return {
      showResume: false,
      moodMessage: "Pick a mood ✨"
    }
  },
  methods: {
    setMood(mood) {
      if (mood === "happy") this.moodMessage = "Feeling happy today ✨";
      if (mood === "tired") this.moodMessage = "A bit tired but still trying 😴";
      if (mood === "motivated") this.moodMessage = "Motivated and focused 🔥";
      if (mood === "soft") this.moodMessage = "Soft and calm energy 💗";
      if (mood === "excited") this.moodMessage = "Super excited today 🤩";
      if (mood === "chill") this.moodMessage = "Feeling relaxed 😌";
      if (mood === "sassy") this.moodMessage = "Feeling a little sassy 😏";
      if (mood === "sleepy") this.moodMessage = "So sleepy… need a nap 😪";
    }
  }
}
</script>

<style>
:root {
  --pink: #ffdde1;
  --green: #c1f0b4;
  --dark: #3a6351;
  --gray: #6b7280;
}

.creative {
  padding: 60px 20px;
  background: linear-gradient(135deg, #fff7f0, #f0fff6);
  font-family: 'Poppins', sans-serif;
}

.creative h1 {
  text-align: center;
  font-size: 36px;
  color: var(--dark);
  margin-bottom: 40px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  max-width: 1100px;
  margin: auto;
}

.card {
  background: white;
  padding: 25px;
  border-radius: 25px;
  box-shadow: 0 12px 35px rgba(0,0,0,0.08);
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 40px rgba(0,0,0,0.12);
}

.card h2 {
  color: var(--dark);
  margin-bottom: 15px;
}

.resume-preview {
  padding: 10px 0;
}

.name {
  font-size: 20px;
  font-weight: 600;
  color: var(--dark);
}

.subtitle {
  font-size: 14px;
  color: var(--gray);
  margin-bottom: 20px;
}

.read-more {
  border: none;
  background: linear-gradient(135deg, var(--pink), var(--green));
  color: var(--dark);
  padding: 8px 20px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 600;
}

.read-more:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.resume-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(255,255,255,0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.resume-card-full {
  background: linear-gradient(135deg, #fff7f0, #f0fff6);
  max-width: 800px;
  width: 90%;
  max-height: 90vh;
  padding: 40px;
  border-radius: 25px;
  overflow-y: auto;
  box-shadow: 0 15px 50px rgba(0,0,0,0.15);
  position: relative;
}

.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  border: none;
  background: var(--pink);
  color: var(--dark);
  padding: 10px 15px;
  font-size: 18px;
  border-radius: 50%;
  cursor: pointer;
  font-weight: 600;
}

.resume-full {
  font-size: 15px;
  line-height: 1.8;
  color: var(--dark);
  text-align: left;
}

.section-title {
  margin-top: 20px;
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 10px;
  color: var(--dark);
}

ul {
  margin-left: 20px;
  list-style-type: disc;
}

strong {
  font-weight: 600;
}

.hobbies {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.hobbies span {
  padding: 8px 14px;
  border-radius: 20px;
  background: linear-gradient(135deg, var(--pink), var(--green));
  color: var(--dark);
  font-weight: 500;
}

.mood {
  margin-bottom: 15px;
  color: var(--dark);
}

.moods {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.moods button {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  border: none;
  font-size: 20px;
  background: linear-gradient(135deg, var(--pink), var(--green));
  cursor: pointer;
  transition: transform 0.2s ease;
}

.moods button:hover {
  transform: translateY(-3px);
}
</style>
