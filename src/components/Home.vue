<template>
  <div class="home-container">
    <h1>Bienvenido, {{ userEmail }}</h1>

    <div class="home-buttons">
      <button @click="goPokedex">Ir a Pokedex</button>
      <button @click="handleLogout" class="logout-btn">Cerrar sesión</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { getCurrentUser, logout } from "../services/auth";

const router = useRouter();
const user = getCurrentUser();
const userEmail = user ? user.email : "";

const handleLogout = () => {
  logout();
  router.push("/login");
};

const goPokedex = () => {
  router.push("/pokedex");
};
</script>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  text-align: center;
}

.home-buttons {
  margin-top: 20px;
  display: flex;
  gap: 15px;
}

button {
  padding: 10px 20px;
  border-radius: 10px;
  border: none;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  opacity: 0.9;
}

.logout-btn {
  background-color: #e74c3c;
  color: white;
}

button:first-child {
  background-color: #27ae60;
  color: white;
}
</style>
