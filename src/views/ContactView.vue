<template>
  <div class="contact-wrapper">
    <div class="contact-page">
      <h1>Get in Touch</h1>
      <p class="subtitle">I’d love to hear from you! Drop me a message below.</p>
      <form @submit.prevent="sendMessage">
        <input v-model="name" type="text" placeholder="Your Name" required />
        <input v-model="email" type="email" placeholder="Your Email" required />
        <textarea v-model="message" placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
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
      alert(`Thanks ${this.name}, your message has been sent! ✨`);
      this.name = "";
      this.email = "";
      this.message = "";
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

html, body {
  height: 100%;
  margin: 0;
  padding: 0;
  font-family: 'Poppins', sans-serif;
  overflow: hidden;
}

.contact-wrapper {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #fff7f0, #f0fff6);
  display: flex;
  justify-content: center;
  align-items: center;
}

.contact-page {
  width: 400px;
  height: 400px;
  padding: 30px;
  border-radius: 25px;
  background: #ffffff;
  box-shadow: 0 12px 35px rgba(0,0,0,0.15);
  display: flex;
  flex-direction: column;
  justify-content: center;
  transform: translateY(30px); /* slightly lower */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.contact-page:hover {
  transform: translateY(25px);
  box-shadow: 0 18px 45px rgba(0,0,0,0.2);
}

.contact-page h1 {
  text-align: center;
  font-size: 28px;
  color: var(--dark);
  margin-bottom: 8px;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.1);
}

.contact-page .subtitle {
  text-align: center;
  font-size: 13px;
  color: var(--dark);
  opacity: 0.9;
  margin-bottom: 20px;
}

.contact-page form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-page input,
.contact-page textarea {
  padding: 12px;
  border-radius: 15px;
  border: 1px solid rgba(0,0,0,0.2);
  background: #fdfdfd;
  color: var(--dark);
  font-size: 14px;
  font-weight: 500;
  box-shadow: inset 2px 2px 6px rgba(0,0,0,0.07), inset -2px -2px 6px rgba(255,255,255,0.3);
  transition: background 0.3s ease, box-shadow 0.3s ease;
}

.contact-page input::placeholder,
.contact-page textarea::placeholder {
  color: var(--gray);
  opacity: 0.8;
}

.contact-page input:focus,
.contact-page textarea:focus {
  outline: none;
  background: #ffffff;
  box-shadow: inset 2px 2px 8px rgba(0,0,0,0.12), inset -2px -2px 8px rgba(255,255,255,0.35);
}

.contact-page textarea {
  resize: none;
  height: 80px;
}

.contact-page button {
  padding: 12px;
  border: none;
  border-radius: 20px;
  background: linear-gradient(135deg, var(--pink), var(--green));
  color: var(--dark);
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.2s ease, box-shadow 0.3s ease;
}

.contact-page button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}
</style>
