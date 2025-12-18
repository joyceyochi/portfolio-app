<template>
  <div class="profile-content">
    <div class="profile-card">
      <!-- Avatar -->
      <div class="avatar-wrapper">
        <img :src="myPhoto" alt="Profile Photo" class="profile-pic" />
      </div>

      <!-- Name & Bio -->
      <h1>Mary Joyce Sumagang</h1>
      <p class="bio">
        Bachelor of Science in Computer Engineering
      </p>

      <!-- Socials -->
      <div class="socials">
        <a href="https://www.instagram.com/joyce__yochi/" target="_blank">Instagram</a>
        <a href="https://www.linkedin.com/in/sumagang-mary-joyce-182381272/" target="_blank">LinkedIn</a>
        <a href="https://www.facebook.com/maryjoyce.sumagang.9" target="_blank">Facebook</a>
      </div>

      <!-- Contact Details -->
      <div class="details">
        <div class="detail-item">
          <h3>Location</h3>
          <p>Quezon City, Philippines</p>
        </div>
        <div class="detail-item">
          <h3>Email</h3>
          <p>maryjoycesumagang@gmail.com</p>
        </div>
        <div class="detail-item">
          <h3>Phone</h3>
          <p>+63 9648959166</p>
        </div>
      </div>

      <!-- About Me -->
      <div class="about-me">
        <h2>About Me</h2>
        <p>
Hi! I’m Mary Joyce, a passionate Computer Engineering student who loves creating digital experiences. I enjoy coding, exploring new tech, and designing aesthetic interfaces. When I’m not in front of a screen, I love spending time with family, listening to music, and playing Sims.
        </p>
      </div>

      <!-- Skills -->
      <div class="skills">
        <h2>Skills</h2>
        <div class="skill-tags">
          <span>JavaScript</span>
          <span>Vue.js</span>
          <span>HTML/CSS</span>
          <span>Python</span>
          <span>Figma</span>
          <span>Problem Solving</span>
        </div>
      </div>

      <!-- Education -->
      <div class="education">
        <h2>Education</h2>
        <p>Bachelor of Science in Computer Engineering - Polytechnic University of the Philippines</p>
      </div>
    </div>
  </div>
</template>

<script>
import myPhoto from '@/assets/joyce.jpg'

export default {
  name: "ProfileView",
  data() {
    return {
      myPhoto
    }
  }
}
</script>

<style>
.profile-content {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  background: linear-gradient(135deg, #fff7f0, #f0fff6);
  padding: 50px 20px;
  font-family: 'Poppins', sans-serif;
}

/* Profile Card */
.profile-card {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border-radius: 30px;
  padding: 60px 60px;
  max-width: 1000px;
  width: 90%;
  text-align: center;
  box-shadow: 0 25px 60px rgba(0,0,0,0.1);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.profile-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 35px 80px rgba(0,0,0,0.15);
}

/* Avatar */
.avatar-wrapper {
  margin-bottom: 25px;
}

.profile-pic {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  border: 6px solid #ffdde1;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.profile-pic:hover {
  transform: scale(1.08);
}

/* Name & Bio */
.profile-card h1 {
  font-size: 36px;
  color: #3a6351;
  margin-bottom: 12px;
  font-weight: 600;
}

.bio {
  font-size: 18px;
  color: #3a6351;
  margin-bottom: 25px;
  line-height: 1.5;
}

/* Socials */
.socials {
  margin-bottom: 30px;
}

.socials a {
  margin: 0 10px;
  padding: 12px 25px;
  border-radius: 25px;
  background: #ffd1dc;
  color: #3a6351;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.socials a:hover {
  background: #a8e6cf;
  color: #3a6351;
}

/* Details */
.details {
  display: flex;
  justify-content: space-between;
  gap: 40px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.detail-item {
  flex: 1;
  min-width: 120px;
  text-align: center;
}

.detail-item h3 {
  font-size: 16px;
  margin-bottom: 5px;
  font-weight: 600;
}

.detail-item p {
  font-size: 16px;
  margin: 0;
}

/* Sections */
.about-me, .skills, .education {
  margin-top: 40px;
  text-align: left;
}

.about-me h2,
.skills h2,
.education h2 {
  color: #3a6351;
  font-size: 24px;
  margin-bottom: 10px;
}

.about-me p,
.skills p,
.education p {
  font-size: 16px;
  line-height: 1.5;
  color: #3a6351;
}

/* Skills Tags */
.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill-tags span {
  background: #ffd1dc;
  color: #3a6351;
  padding: 5px 15px;
  border-radius: 20px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.skill-tags span:hover {
  background: #a8e6cf;
}

/* Responsive */
@media (max-width: 900px) {
  .profile-card {
    max-width: 95%;
    padding: 50px 30px;
  }

  .profile-pic {
    width: 160px;
    height: 160px;
  }

  .profile-card h1 {
    font-size: 28px;
  }

  .bio, .detail-item p, .detail-item h3, .about-me p, .skills p, .education p {
    font-size: 14px;
  }

  .socials a {
    padding: 10px 18px;
    margin: 5px;
    border-radius: 20px;
  }

  .details {
    flex-direction: column;
    gap: 15px;
  }
}
</style>
