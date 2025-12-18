<template>
  <div class="contact">
    <h1>Contact Me</h1>
    <form @submit.prevent="sendMessage">
      <input v-model="name" placeholder="Name" required />
      <input v-model="email" type="email" placeholder="Email" required />
      <textarea v-model="message" placeholder="Message" required></textarea>
      <button type="submit">Send</button>
    </form>
  </div>
</template>

<script>
export default {
  name: "ContactView",
  data() {
    return {
      name: "",
      email: "",
      message: ""
    }
  },
  methods: {
    sendMessage() {
      alert(`Thanks ${this.name}, your message has been sent!`)
      this.name = ""
      this.email = ""
      this.message = ""
    }
  }
}
</script>

<style>
.contact {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 20px;
  min-height: 100vh;
  background: linear-gradient(135deg, #fff7f0, #f0fff6);
  font-family: 'Poppins', sans-serif;
}

.contact h1 {
  font-size: 36px;
  color: #3a6351;
  margin-bottom: 40px;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.1);
}

.contact form {
  background: #ffffffcc; /* semi-transparent white */
  backdrop-filter: blur(10px);
  border-radius: 25px;
  padding: 40px 30px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 450px;
}

input, textarea {
  margin-bottom: 20px;
  padding: 15px 20px;
  border: none;
  border-radius: 15px;
  background: #f0f7f4;
  box-shadow: inset 2px 2px 5px rgba(0,0,0,0.05);
  font-size: 16px;
  transition: all 0.3s ease;
}

input:focus, textarea:focus {
  outline: none;
  background: #e0f3ea;
  box-shadow: 0 0 10px rgba(58,99,81,0.3);
}

textarea {
  min-height: 120px;
  resize: none;
}

button {
  padding: 15px;
  border: none;
  border-radius: 20px;
  background: linear-gradient(135deg, #ffdde1, #c1f0b4);
  color: #3a6351;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
  background: linear-gradient(135deg, #c1f0b4, #ffdde1);
}
</style>
