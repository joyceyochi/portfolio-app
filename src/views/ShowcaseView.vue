<template>
  <div class="showcase-content">
    <h1>My Projects</h1>
    <div class="projects-grid">
      
      <!-- Calculator Project Card -->
      <div class="project-card">
        <h2>Calculator</h2>
        <p>
          An interactive calculator featuring memory buttons (MC, MR, M+, M-, MS, M), 
          number base conversion (Binary, Octal, Decimal, Hexadecimal), and basic arithmetic 
          operations for integers (addition, subtraction, multiplication, division). 
          Perfect for quick calculations and learning number systems.
        </p>
        
        <div class="gallery">
          <img src="@/assets/calculator.png" alt="Calculator Screenshot" />
        </div>

        <a href="https://drive.google.com/drive/u/0/folders/1sHcMtTSX23cU4YOWKZFbojGTGhgT3Nw4" target="_blank">View Project</a>
      </div>

      <!-- Dreamscape Diaries Project Card -->
      <div class="project-card">
        <h2>Dreamscape Diaries</h2>
        <p>
          "Where memories are preserved, and stories are shared." A personal diary platform to upload photos, write letters, and save your memories for the present and future.
        </p>
        
        <div class="gallery">
          <img src="@/assets/dd.png" alt="Dreamscape Diaries Screenshot" />
        </div>

        <a href="https://drive.google.com/drive/u/0/folders/11Gt-MsysXBtGvMFMNEI-yDi_Ir0kPc7O" target="_blank">View Project</a>
      </div>

      <!-- PUP Vicinity Map Project Card -->
      <div class="project-card">
        <h2>PUP Vicinity Map</h2>
        <p>
          An interactive map showing the vicinity of PUP campuses, highlighting key locations for easy navigation.
        </p>
        
        <div class="gallery">
          <img src="@/assets/map.png" alt="PUP Vicinity Map Screenshot" />
        </div>

        <a href="https://drive.google.com/drive/folders/1EXcNp5XK-5LdIPz1yoj74bfxsPu-HmAA?usp=sharing" target="_blank">View Project</a>
      </div>

      <!-- Breasy Project Card -->
      <div class="project-card">
        <h2>BREASY: Solar-Powered Portable Nebulizer with Health Monitoring App</h2>
        <p>
          A solar-powered portable nebulizer was developed to provide asthma patients a reliable, energy-efficient, and portable solution for managing their condition anytime and anywhere, even without electricity.        </p>
        
        <div class="gallery">
          <img src="@/assets/breasy.jpg" alt="Breasy Screenshot" />
        </div>

        <a href="https://drive.google.com/drive/u/0/folders/1BmXhTscPPs8Sx-3qIJtPWP9igkiKDeTP" target="_blank">View Project</a>
      </div>

      <!-- Smart Trash Bin Project Card -->
      <div class="project-card">
        <h2>Cloud Based Smart Trash Bin with Monitoring System</h2>
        <p>
        A cloud-based smart trash bin with a monitoring system that automatically segregates metal and plastic waste.        </p>
        
        <div class="gallery">
          <img src="@/assets/trashbin.jpg" alt="Smart Trash Bin Screenshot" />
        </div>

        <a href="https://drive.google.com/drive/u/0/folders/1cogWJLSzdqcb5A6DhPIJyvI2ErPmAz-o" target="_blank">View Project</a>
      </div>

      <!-- SwiftThreads Project Card -->
      <div class="project-card">
        <h2>SwiftThreads</h2>
        <p>
          An online platform where you can browse and purchase a wide variety of fabrics for all your creative projects.
        </p>
        
        <div class="gallery">
          <img src="@/assets/st.png" alt="SwiftThreads Screenshot" />
        </div>

        <a href="https://drive.google.com/drive/u/0/folders/1B-XbMRb42drobhU0ca8sbT6voe-_gnU4" target="_blank">View Project</a>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "PortfolioShowcase",
}
</script>

<style>
.showcase-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  background: inherit;
}

.showcase-content h1 {
  font-size: 36px;
  color: #3a6351;
  margin-bottom: 30px;
  font-weight: 700;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  width: 100%;
  max-width: 1200px;
}

.project-card {
  background: white;
  border-radius: 25px;
  padding: 30px 20px;
  text-align: center;
  box-shadow: 0 20px 50px rgba(0,0,0,0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
}

.project-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 30px 70px rgba(0,0,0,0.25);
  background: linear-gradient(135deg, #ffd1dc, #a8e6cf);
}

.project-card h2 {
  font-size: 22px;
  color: #3a6351;
  margin-bottom: 12px;
  font-weight: 600;
}

.project-card p {
  font-size: 14px;
  color: #3a6351;
  line-height: 1.5;
  margin-bottom: 15px;
}

.project-card img {
  width: 100%;
  border-radius: 20px;
  margin-bottom: 15px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

/* Gallery inside each project */
.gallery {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 15px;
}

.gallery img {
  width: 90px;
  height: 60px;
  border-radius: 15px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.gallery img:hover {
  transform: scale(5);
  cursor: pointer;
}

.project-card a {
  display: inline-block;
  padding: 10px 25px;
  border-radius: 20px;
  background: #ffdde1;
  color: #3a6351;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.3s ease;
}

.project-card a:hover {
  background: #a8e6cf;
  color: #3a6351;
}
</style>
