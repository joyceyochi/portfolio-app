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
  background: linear-gradient(135deg, #ffb6c1, #a8e6cf); /* pink + green */
}

.login {
  max-width: 380px;
  margin: 120px auto;
  background: rgba(255, 255, 255, 0.9);
  padding: 50px 40px;
  border-radius: 25px;
  box-shadow: 0 12px 30px rgba(0,0,0,0.2);
  text-align: center;
  transition: transform 0.3s ease;
}

.login:hover {
  transform: translateY(-5px);
}

.login h2 {
  color: #3a6351;
  margin-bottom: 35px;
  font-weight: 600;
  letter-spacing: 1px;
}

.login input {
  width: 85%;
  margin-bottom: 18px;
  padding: 12px;
  border: 2px solid #ffb6c1;
  border-radius: 15px;
  outline: none;
  font-size: 16px;
  transition: border-color 0.3s ease;
}

.login input:focus {
  border-color: #3a6351;
}

.login button {
  width: 55%;
  padding: 12px;
  background: #3a6351; /* dark green */
  border: none;
  border-radius: 15px;
  cursor: pointer;
  font-weight: bold;
  color: #fff;
  font-size: 16px;
  transition: all 0.3s ease;
}

.login button:hover {
  background: #ffb6c1; /* pink on hover */
  color: #3a6351;
}

.login p {
  color: #ff4c61; /* soft red for error */
  margin-top: 18px;
  font-weight: 500;
}
</style>
