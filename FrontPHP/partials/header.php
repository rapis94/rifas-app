<?php
?>

<body>

    <div class="max-w-[600px] relative m-auto">
        <div class="cartel resaltar" id="mensajePortada"></div>
        <div id="portada">
            <div id="ads-carousel" class="carousel slide" data-bs-ride="carousel"
                style="width: 100%; aspect-ratio: 16/9">
                <div class="carousel-indicators">

                    <?php
                    foreach ($portadas as $key => $portada) {
                        ?>
                        <button type="button" class="<?= $key == 0 ? "active" : "" ?>" data-bs-target="#ads-carousel"
                            data-bs-slide-to="
                <?= $key ?>" aria-label="">
                        </button>
                        <?php
                    }
                    ?>

                </div>

                <div class="carousel-inner">

                    <?php
                    foreach ($portadas as $key => $portada) {
                        ?>
                        <a class="carousel-item <?= $key == 0 ? "active" : "" ?>" href="
                <?= $portada->link ?>">
                            <img src="<?= SERVER_API ?>/fotos/<?= $portada->foto ?>" class="d-block"
                                style="margin: auto; height: 100%; width: 100%; object-fit: scale-down; aspect-ratio: 16/9"
                                alt="
                <?= $portada->Nombre ?>">
                            <div class="carousel-caption d-none d-md-block">
                                <h5></h5>
                                <p></p>
                            </div>
                        </a>
                        <?php
                    }
                    ?>

                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#ads-carousel" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Anterior</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#ads-carousel" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Siguiente</span>
                </button>
            </div>

        </div>
        <nav style="display: flex; justify-content: center; column-gap: 10px;row-gap: 10px; padding: 10px">

            <a class="botonImagenS accion invertIcon" href="/index.php">
                <img src="/img/icon/homa.png" class="icon">
                <?= $data["inicio"] ?? "Inicio" ?>
            </a>
            <a class="botonImagen accion invertIcon" href="/carrito"><img src="/img/icon/carrito.png"
                    class="icon">Carrito
                <b id="numerito" style="display: none;"></b></a>

        </nav>

        <div id="viewConfig">
            <div class="flex justify-center w-full">
                <button class="btn botonIcon invertIcon btn-success" style="z-index: 150" id="cambiarMoneda"
                    onclick="elegirMoneda()"><img src="/img/icon/cambiar.png" class="icon"
                        style="width: 48px;"></button>
            </div>
        </div>

        <nav id="main-nav">
            <ul>
                <?php
                if (isset($responseCatSEO)) {
                    foreach ($responseCatSEO as $categoria) {
                        ?>
                        <li>
                            <a href="<?= "/" . $categoria->slugTipo . "/" . $categoria->slug ?>">
                                <?= $categoria->Nombre ?>
                            </a>
                        </li>
                        <?php
                    }
                }


                ?>
            </ul>

        </nav>