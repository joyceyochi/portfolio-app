<template>
  <div class="dashboard">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <h2>My Portfolio</h2>
      </div>
      <nav class="nav-links">
        <router-link to="/portfolio/profile" active-class="active">Profile</router-link>
        <router-link to="/portfolio/showcase" active-class="active">Portfolio Showcase</router-link>
        <router-link to="/portfolio/contact" active-class="active">Contact</router-link>
        <router-link to="/portfolio/creative" active-class="active">Creative</router-link>
      </nav>
      <div class="sidebar-footer">
        <p>Designed by Joyce ✨</p>
      </div>
    </aside>

    <!-- Main content -->
    <main :class="['content', $route.name === 'ContactView' ? 'plain-bg' : '']">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: "DashboardLayout"
}
</script>

<style>
.dashboard {
  display: flex;
  height: 100vh;
  font-family: 'Poppins', sans-serif;
  overflow: hidden;
}

/* Sidebar */
.sidebar {
  width: 250px;
  background: linear-gradient(180deg, #ffdde1, #c1f0b4);
  padding: 30px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 0 30px 30px 0;
  box-shadow: 5px 0 20px rgba(0,0,0,0.1);
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
}

.sidebar-header h2 {
  color: #3a6351;
  text-align: center;
  font-size: 26px;
  font-weight: 600;
  margin-bottom: 40px;
  letter-spacing: 1px;
}

.nav-links a {
  display: block;
  margin-bottom: 20px;
  color: #3a6351;
  text-decoration: none;
  font-weight: 500;
  padding: 12px 15px;
  border-radius: 15px;
  transition: all 0.3s ease;
}

.nav-links a.active,
.nav-links a:hover {
  background: #3a6351;
  color: #fff;
  transform: translateX(5px);
}

.sidebar-footer {
  text-align: center;
  font-size: 12px;
  color: #3a6351;
}

/* Main content */
.content {
  flex: 1;
  margin-left: 250px;
  padding: 50px;
  background: linear-gradient(135deg, #fff7f0, #f0fff6); /* default gradient */
  overflow-y: auto;
  height: 100vh;
  border-radius: 0 0 0 30px;
  box-sizing: border-box;
}

/* Plain background for contact page */
.content.plain-bg {
  background: #f9f7f6; /* soft neutral background for better aesthetics */
}

/* Scrollbar */
.content::-webkit-scrollbar {
  width: 8px;
}

.content::-webkit-scrollbar-track {
  background: #f0f0f0;
  border-radius: 10px;
}

.content::-webkit-scrollbar-thumb {
  background: #a8e6cf;
  border-radius: 10px;
}
</style>
