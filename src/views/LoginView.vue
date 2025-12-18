<template>
  <div class="login">
    <h2>Welcome Back!</h2>
    <input v-model="username" placeholder="Username" />
    <input v-model="password" type="password" placeholder="Password" />
    <button @click="login">Login</button>
    <p v-if="error">{{ error }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
      error: ''
    }
  },
  methods: {
    login() {
      if (this.username === 'admin' && this.password === '1234') {
        this.$router.push('/portfolio/profile')
      } else {
        this.error = 'Wrong username or password'
      }
    }
  }
}
</script>

<style>
body {
  margin: 0;
  font-family: 'Poppins', sans-serif;
  background: linear-gradient(135deg, #ffb6c1, #a8e6cf); /* your original pink + green */
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.login {
  width: 380px;
  background: rgba(255, 255, 255, 0.95);
  padding: 60px 45px;
  border-radius: 30px;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0,0,0,0.2), 0 0 30px rgba(255,182,193,0.3) inset;
  backdrop-filter: blur(12px);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.login:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 25px 50px rgba(0,0,0,0.25), 0 0 50px rgba(255,182,193,0.4) inset;
}

.login h2 {
  font-size: 32px;
  color: #3a6351;
  margin-bottom: 40px;
  font-weight: 600;
  letter-spacing: 1px;
}

.login input {
  width: 90%;
  padding: 14px 20px;
  margin-bottom: 20px;
  border-radius: 20px;
  border: 2px solid #ffb6c1;
  background: #f0fff6;
  font-size: 16px;
  box-shadow: inset 2px 2px 8px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
}

.login input:focus {
  border-color: #3a6351;
  background: #fff0f5;
  box-shadow: inset 2px 2px 10px rgba(58,99,81,0.1);
  outline: none;
}

.login button {
  width: 60%;
  padding: 14px;
  border-radius: 25px;
  border: none;
  background: #3a6351;
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}

.login button:hover {
  background: linear-gradient(135deg, #ffdde1, #c1f0b4);
  color: #3a6351;
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 12px 25px rgba(0,0,0,0.25);
}

.login p {
  color: #ff4c61;
  margin-top: 18px;
  font-weight: 500;
  font-size: 14px;
  letter-spacing: 0.5px;
}
</style>
