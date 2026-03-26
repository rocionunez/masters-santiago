<template>
    <div class="container">
        <h1 class="text-center my-5">Etapas del torneo</h1>
        <button class="btn btn-outline-primary mb-5" @click="$router.push('/')"> < Inicio </button>
        <div class="accordion mb-5" id="accordionExample">
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button fs-3 fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                        Kickoff y clasificatorias <span class="badge text-bg-warning mx-3 text-uppercase">Previo al torneo</span> 
                    </button>
                </h2>
                <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                    <div class="accordion-body">
                        <p class="fs-5">
                            Cada región (CHINA, AMERICAS, EMEA y PACIFIC) llevó a cabo el torneo <strong>Kickoff.</strong> 
                            Los tres mejores equipos por región clasificaron a la <strong class="text-uppercase"> Masters Santiago.</strong>
                        </p>
                        <p class="fs-5">
                            Se realizaron 3 finales para definir los primeros tres puestos (también conocidas como "seeds"). Clasificar como la primera seed de la región permite el pase directo a <strong>Eliminatorias (Playoffs)</strong> sin pasar por la etapa suiza.
                        </p>
                        <button class="btn btn-outline-primary" @click="$router.push('equipos')">Ver más información de los equipos aquí</button>
                    </div>
                </div>
            </div>
        <div class="accordion-item">
            <h2 class="accordion-header">
            <button class="accordion-button collapsed fs-3 fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                Etapa Suiza 
            </button>
            </h2>
            <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                    <p class="fs-5">
                        Se definen los partidos vía sorteo. Durante el primer partido, no se permiten enfrentamientos pertenecientes a la misma región.
                    </p>
                    <p class="fs-5">
                        Los equipos que acumulen 2 victorias <strong>clasifican a eliminatorias</strong>. 
                    </p>
                    <p class="fs-5">
                        Los equipos que acumulen 2 derrotas son <strong>eliminados.</strong>
                    </p>
                    <p class="fs-5">Los equipos que participan de la etapa suiza son:</p>
                    <table class="table">
                        <thead>
                            <tr>
                                <th scope="col">Equipo</th>
                                <th scope="col">Región</th>
                                <th scope="col">Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="equipo in equiposFiltradosSwiss"
                            :key = "id">
                            <td>{{ equipo.name }}</td>
                            <td>{{ equipo.vct }}</td>
                            <td><span class="badge text-bg-success rounded-pill p-2" v-if="equipo.status">Clasica a eliminatorias</span> 
                                <span class="badge text-bg-danger text-uppercase rounded-pill p-2" v-if="!equipo.status">eliminado</span>
                            </td>

                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
            <div class="accordion-item">
            <h2 class="accordion-header">
            <button class="accordion-button collapsed fs-3 fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                Eliminatorias
            </button>
            </h2>
                <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                    <div class="accordion-body">
                        <div class="fs-5">
                            Estos equipos clasificaron como seed #1 de su región, clasificando directamente a la etapa de eliminatorias (Playoffs)
                            <ul class="list-group list-group-flush">
                                <li class="list-group-item"  v-for="equipo in equiposFiltradosPlayoffs">
                                    <img :src="equipo.logo" alt="Logo Esports" class="logo mx-3">
                                    <span>{{ equipo.name }} - {{ equipo.vct }}</span>
                                </li>
                            </ul>
                            Las partidas serán definidas a través de un sorteo una vez se conozcan todos los equipos clasificados a playoffs.
                            <p>
                                Para acceder a los resultados de este torneo hacer click 
                                <a href="/partidos/">
                                    aquí.
                                </a>
                                
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { equipos } from '@/data/equipos';
const props = defineProps({
    id: Number,
    name: String,
    vct: String,
    logo: String,
    seed: Number,
    status: Boolean
})
// equipos.value devuelve un array con los datos
const equiposFiltradosSwiss = equipos.value.filter(team => team.seed >= 2)
const equiposFiltradosPlayoffs = equipos.value.filter(team => team.seed == 1)
</script>
<style scoped>
.logo {
    width: 40px;
}
</style>