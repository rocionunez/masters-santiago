<script setup>
import { equipos } from '@/data/equipos';
const props = defineProps({
    id: Number,
    name: String,
    roster: Array,
    coach: String,
    vct: String,
    logo: String
})
import { useRouter } from 'vue-router';
import mastersSantiago from '@/assets/img/masters-santiago-2026.jpg'
const router = useRouter()
const irAEquipo = (id) => {
    router.push(`/equipos/${id}`)
}
</script>

<template>
    <div class="container">
        <h1 class="text-center display-1 fw-bold my-3">EQUIPOS</h1>
        <button class="btn btn-outline-primary" @click="$router.push('/')"> < Inicio </button>
        <p class="text-center">Todo lo que necesitas saber sobre los equipos clasificados a la Masters Santiago 2026</p>
        <ul class="list-group mb-5">
            <li class="list-group-item d-flex justify-content-between" v-for="equipo in equipos" 
            :key="equipo.id"
            :name="equipo.name"> {{ equipo.id }}.  {{ equipo.name }}
            <button class="btn btn-outline-primary" @click="irAEquipo(equipo.id)">Detalle</button></li>
        </ul>
    </div>
</template>

<style scoped>
</style>
