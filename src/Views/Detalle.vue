<script setup>
    import { equipos } from '@/data/equipos';
    console.log(equipos.value[0].name)
    const props = defineProps({
        id: Number
    })
    const equipo = equipos.value.find(p => p.id === Number(props.id))
    let rosterJoin = (equipo.roster).join(" | ")

</script>
<template>
    <div class="container my-5">
        <h2 class="fw-bold fs-1 text-uppercase text-center">Detalle del equipo {{ equipo.name }}</h2>
        <button class="btn btn-outline-primary" @click="$router.push('/equipos/')"> < Volver </button>

    </div>
    <div class="container d-flex justify-content-center">
        <div class="card my-3 border-0" style="max-width: 700px;">
            <div class="row g-0">
                <div class="col-md-4">
                    <img :src="equipo.logo" class="img-fluid rounded-start mt-5" alt="...">
                </div>
                <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title fw-bold fs-2">{{ equipo.name }}</h5>
                        <p class="card-text fs-4"><strong>COACH: </strong> {{ equipo.coach }}</p>
                        <p class="card-text fs-4"><strong>ROSTER: </strong> {{ rosterJoin }}</p>
                        <p class="card-text fs-4"><strong>REGIÓN: </strong>{{ equipo.vct }}</p>
                        <p class="card-text fs-4"><strong>SEED:</strong> #{{ equipo.seed }}</p>
                        <p class="card-text fs-4" v-show="equipo.status"><strong>ESTADO: </strong>Activo en el torneo</p>
                        <p class="card-text fs-4" v-show="!equipo.status"><strong>ESTADO: </strong>Eliminado</p>
                        <p class="card-text fs-4" v-show="equipo.seed==1">DIRECTO A PLAYOFFS</p>
                        <p class="card-text fs-4" v-show="equipo.seed > 1">Participa en Swiss Stage</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped>
</style>
