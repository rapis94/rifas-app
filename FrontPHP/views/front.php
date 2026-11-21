<?php
$rifa = request("/public/data/cargar-rifa", ["id" => 6]);
$numeros = request("/public/data/cargar-numeros", ["id" => 6]);

?>
<section class="relative overflow-hidden bg-gradient min-h-screen">

    <div class="absolute -top-32 -left-32 w-96 h-96 bg-white/20 rounded-full blur-3xl"></div>
    <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>

    <div class="container mx-auto px-2 md:px-6 py-12 relative z-10">

        <div class="max-w-6xl mx-auto">

            <div class="grid lg:grid-cols-2 gap-10 items-center">

                <div>



                    <h1 class="mt-6 text-4xl lg:text-7xl font-extrabold text-secondary leading-none">
                        NOS VAMOS A
                        <span class="block text-white drop-shadow-lg">
                            ARGENTINA
                        </span>
                    </h1>

                    <p class="mt-6 text-lg text-secondary/90 leading-relaxed">
                        La selección de creadoras de contenido de Uruguay vuelve
                        a enfrentarse a las creadoras argentinas en un nuevo
                        clásico rioplatense.
                    </p>

                    <p class="mt-4 text-lg text-secondary/90 leading-relaxed">
                        Después de dos victorias consecutivas de Uruguay,
                        Argentina será local e intentará recuperar el honor en
                        un encuentro que promete ser histórico.
                    </p>

                    <div class="mt-8 flex flex-wrap gap-4">

                        <a href="#rifa"
                            class="bg-secondary text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition">
                            Participar de la rifa
                        </a>

                        <a href="#premio"
                            class="bg-white/30 backdrop-blur-md text-secondary px-8 py-4 rounded-xl font-bold hover:bg-white/50 transition">
                            Ver premio
                        </a>

                    </div>

                </div>

                <div class="relative">

                    <div class="absolute inset-0 bg-white/20 rounded-3xl blur-xl scale-95">
                    </div>

                    <img src="assets/foto-liga2.jpeg"
                        class="relative rounded-3xl shadow-2xl border-4 border-white/40 w-full"
                        alt="Liga Total Femenina">

                </div>

            </div>

        </div>

        <div class="max-w-5xl mx-auto mt-20">

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div class="bg-white/25 backdrop-blur-md rounded-2xl p-8 text-center">

                    <h3 class="text-5xl font-black text-secondary">2</h3>
                    <p class="mt-2 font-semibold text-secondary">
                        Victorias uruguayas
                    </p>

                </div>

                <div class="bg-white/25 backdrop-blur-md rounded-2xl p-8 text-center">

                    <h3 class="text-5xl font-black text-secondary">1</h3>
                    <p class="mt-2 font-semibold text-secondary">
                        Nuevo clásico internacional
                    </p>

                </div>

                <div class="bg-white/25 backdrop-blur-md rounded-2xl p-8 text-center"
                    style="background-image: url(assets/uruguay.jpg); background-size: cover">

                    <h3 class="text-3xl font-black text-white" style="text-shadow: 1px 1px 4px black;">Representando a
                        Uruguay</h3>
                    <p class="mt-2 font-semibold text-secondary">

                    </p>

                </div>

            </div>

        </div>

        <div id="premio" class="max-w-6xl mx-auto mt-24">

            <div class="bg-white/20 backdrop-blur-md rounded-3xl overflow-hidden shadow-2xl">

                <div class="grid lg:grid-cols-2">

                    <div class="p-10 lg:p-14">

                        <span class="inline-block bg-secondary text-white px-4 py-2 rounded-full text-sm font-bold">
                            PREMIO PRINCIPAL
                        </span>

                        <h2 class="mt-5 text-4xl font-extrabold text-secondary">
                            Smart TV Panavox 40"
                        </h2>

                        <p class="mt-5 text-lg text-secondary/90">
                            Comprando tu número ayudás a financiar el viaje de
                            las creadoras uruguayas y además participás por una
                            Smart TV Panavox de 40 pulgadas.

                        </p>

                        <ul class="mt-6 space-y-3">

                            <li class="flex gap-3 items-center">
                                <i class="fa-solid fa-check text-secondary"></i>
                                <span>Premio nuevo</span>
                            </li>

                            <li class="flex gap-3 items-center">
                                <i class="fa-solid fa-check text-secondary"></i>
                                <span>Sorteo transparente</span>
                            </li>

                            <li class="flex gap-3 items-center">
                                <i class="fa-solid fa-check text-secondary"></i>
                                <span>Ayudás a representar a Uruguay</span>
                            </li>

                        </ul>

                    </div>

                    <div class="bg-secondary p-8 flex items-center">

                        <div class="carousel-wrapper relative w-full max-w-4xl mx-auto rounded-xl">

                            <div
                                class="carousel flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide">
                                <?php
                                foreach (json_decode($rifa[0]->fotos) as $foto) {
                                    ?>
                                    <div class="w-full flex-shrink-0 snap-center relative overflow-hidden ">
                                        <img src="<?= SERVER_API ?>/fotos/premios/<?= $foto ?>"
                                            class="w-full aspect-1/1 object-contain rounded-2xl" />
                                    </div>
                                    <?php
                                }
                                ?>


                                <button
                                    class="carousel-prev absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-black/70">
                                    <i class="fa-solid fa-chevron-left"></i>
                                </button>


                                <button
                                    class="carousel-next absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-black/70">
                                    <i class="fa-solid fa-chevron-right"></i>
                                </button>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div id="rifa" class="max-w-4xl mx-auto mt-20">

                <div class="bg-secondary rounded-3xl p-4 md:p-10 text-center shadow-2xl">

                    <h2 class="text-4xl font-extrabold text-white">
                        Ayudá a llevar a Uruguay a la victoria
                    </h2>

                    <p class="text-primary mt-4 text-lg">
                        Cada número comprado suma para que nuestras creadoras puedan
                        competir en Argentina.
                    </p>
                    <div class="space-y-4">
                        <b class="text-white">Numeros seleccionados:</b>
                        <div id="numeros-sel" class="flex flex-wrap p-2 bg-primary rounded-xl">
                        </div>
                        <button onclick="comprarNumeros()" class="bg-green-600 text-white flex gap-4 p-4 md:text-xl rounded-xl items-center"><i class="fa-solid fa-cart-shopping"></i> Comprar numeros seleccionados</button>

                        <div class="flex gap-2">

                            <input id="searchNumero" type="number" placeholder="Buscar número..."
                                class="border w-[75%] rounded-xl p-3">

                            <button id="btnBuscar" class="bg-primary text-secondary px-4 rounded-xl font-bold">
                                Buscar
                            </button>

                        </div>

                        <div class="flex justify-center items-center gap-4 text-sm md:text-normal">

                            <button id="btnAnterior" class="bg-secondary text-white px-4 py-2 rounded-xl">
                                ← Anterior
                            </button>

                            <span id="paginaActual" class="font-bold text-white">
                                Página 1
                            </span>

                            <button id="btnSiguiente" class="bg-secondary text-white px-4 py-2 rounded-xl">
                                Siguiente →
                            </button>

                        </div>

                    </div>
                    <div id="numeros" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 text-sm md:text-normal"></div>





                </div>

            </div>

        </div>

</section>