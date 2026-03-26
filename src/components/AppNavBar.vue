<template>
    <nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
        <div class="container-fluid">
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <div class="navbar-nav ms-auto">
                    <router-link to="/" class="nav-link active">Inicio</router-link>
                    <router-link to="/equipos" class="nav-link">Equipos</router-link>
                    <router-link to="/brackets" class="nav-link">Brackets</router-link>
                    <router-link to="/Partidos" class="nav-link">Partidos</router-link>
                </div>
            
            </div>
        </div>
    </nav>
</template>
<script setup>
</script>
<style scoped></style>