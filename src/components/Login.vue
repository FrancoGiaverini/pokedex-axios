<template>
  <div class="login-container">
    <div class="login-card">
      <h1>Acceso a tu cuenta</h1>

      <input v-model="email" type="email" placeholder="Correo" />
      <input v-model="password" type="password" placeholder="Contraseña" />

      <div class="buttons">
        <button @click="handleLogin">Ingresar</button>
        <button @click="handleRegister">Registrar</button>
      </div>

      <p v-if="message" :class="isError ? 'error-msg' : 'success-msg'">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { login, register } from "../services/auth";

const router = useRouter();
const email = ref("");
const password = ref("");
const message = ref("");
const isError = ref(false);

const handleLogin = () => {
  if (login(email.value, password.value)) {
    isError.value = false;
    message.value = "Login exitoso";
    router.push("/home");
  } else {
    isError.value = true;
    message.value = "Credenciales incorrectas";
  }
};

const handleRegister = () => {
  if (register(email.value, password.value)) {
    isError.value = false;
    message.value = "Usuario registrado correctamente";
    email.value = "";
    password.value = "";
  } else {
    isError.value = true;
    message.value = "Correo ya registrado";
  }
};
</script>

<style scoped>
.login-container { display:flex; justify-content:center; align-items:center; height:100vh; background:#667eea; }
.login-card { background:white; padding:30px; border-radius:15px; width:300px; text-align:center; }
.login-card input { width:100%; margin:5px 0; padding:10px; border-radius:5px; border:1px solid #ccc; }
.buttons { display:flex; justify-content:space-between; margin-top:15px; }
button { flex:1; margin:0 5px; padding:10px; border:none; border-radius:5px; color:white; cursor:pointer; }
button:first-child { background:#764ba2; } button:last-child { background:#28a745; }
.error-msg { color:red; margin-top:10px; }
.success-msg { color:green; margin-top:10px; }
</style>
