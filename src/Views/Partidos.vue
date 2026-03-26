<template>
    <h1 class="text-center my-5">Partidos</h1>
    
    <div class="container mb-5">
        <button class="btn btn-outline-primary" @click="$router.push('/')"> < Inicio </button>
        <table class="table table-hover table-responsive mb-5" id="partidos">
            <thead>
                <tr>
                    <th scope="col">Fecha</th>
                    <th scope="col">Equipos</th>
                    <th scope="col">Etapa</th>
                    <th scope="col">Resultado</th>
                    <th scope="col">Equipo Ganador</th>
                </tr>
            </thead>
            <tbody v-for="(partido, index) in partidos">
                <tr>
                    <td>
                        {{ partido.date }}
                    </td>
                    <td>{{ teamsA[index].name }} vs {{ teamsB[index].name }} </td>
                    <td>
                        {{ partido.stage }}
                    </td>
                    <td>
                        {{ partido.teamAMaps }} - {{ partido.teamBMaps }}
                    </td>
                    <td>
                        {{ winners[index].name }}
                    </td>
                </tr>
                
            </tbody>
        </table>

    </div>
</template>
<script setup>
import { equipos } from '@/data/equipos';
import { partidos } from '@/data/partidos.js'
import { ref } from 'vue';
const props = defineProps({
    id: Number,
    name: String,
    vct: String,
    logo: String,
    seed: Number,
    status: Boolean
})
// conectar los id de los partidos y de los equipos
const arrrayPartidos = partidos.value ;
const arrayEquipos = equipos.value ;
const teamsA = ref(arrrayPartidos.map(equiposA => {
    const matched = arrayEquipos.find(equiposB => equiposB.id === equiposA.teamAid);
    if (matched){
        return {equiposA, name : matched.name};
    }else {
        return equiposA
    }
})
)
const teamsB = ref(arrrayPartidos.map(equiposA => {
    const matched = arrayEquipos.find(equiposB => equiposB.id === equiposA.teamBid);
    if (matched){
        return {equiposA, name : matched.name};
    }else {
        return equiposA
    }
})
)
const winners = ref(arrrayPartidos.map(equiposA => {
    const matched = arrayEquipos.find(equiposB => equiposB.id === equiposA.winner);
    if (matched){
        return {equiposA, name : matched.name};
    }else {
        return equiposA
    }
})
)

</script>
<style scoped></style>