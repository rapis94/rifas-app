<section id="inicio" class="hero wrap">
  <div class="hero-copy"><span class="eyebrow">UNA RIFA SOLIDARIA ♥</span>
    <h1>Juntos por los sueños de <em>Melanie</em></h1>
    <p>Una historia, muchos sueños y un camino por recorrer. Sumate y acompañala en esta etapa tan especial.</p>
    <div class="buttons"><a class="button" href="#apoyar">Quiero apoyar <span>↗</span></a><a class="text-link"
        href="#historia">Conocé su historia ↓</a></div>
    <div class="hero-note"><strong>$ 150</strong><span>por número<br><small>Sorteo: Lotería de fin de año</small></span>
    </div>
  </div>
  <div class="carousel" aria-label="Fotos de Melanie">
    <div class="slides"><?php for ($i = 1; $i <= 5; $i++): ?><img src="assets/portada<?= $i ?>.jpeg"
          alt="Foto de Melanie <?= $i ?>" <?= $i > 1 ? 'hidden' : '' ?>><?php endfor; ?></div>
    <div class="carousel-controls"><button type="button" data-slide="prev" aria-label="Foto anterior">←</button><span
        id="slide-count">01 / 05</span><button type="button" data-slide="next" aria-label="Foto siguiente">→</button>
    </div>
  </div>
</section>
<section id="historia" class="story">
  <div class="wrap story-grid">
    <div><span class="eyebrow">CONOCÉ A MELANIE</span>
      <h2>Una historia real.<br><em>Muchos sueños.</em></h2>
      <p class="quote">“Humilde por dentro y por fuera”</p>
    </div>
    <div class="story-text">
      <p>Melanie es una mujer auténtica, espontánea, sensible, divertida y con una personalidad muy especial. Amante de
        los animales, de la naturaleza y de esas pequeñas cosas de la vida que muchas veces tienen un valor enorme.</p>
      <p>Es una mujer que tiene mucho para dar, que no tiene miedo de mostrarse tal cual es, con sus virtudes, sus
        imperfecciones, sus emociones y su manera tan particular de ver el mundo.</p>
      <p>Hoy está viviendo una experiencia única en Gran Hermano Uruguay, persiguiendo un sueño y animándose a desafiar
        sus propios límites. Su aspiración es crecer, abrirse nuevas oportunidades y construir un camino que le permita
        cumplir muchos de sus proyectos.</p>
      <p>Detrás de la pantalla hay una persona, una familia, sueños y muchísimo esfuerzo. Hoy queremos acompañarla y
        devolverle un poquito de todo el cariño que ella nos transmite.</p>
    </div>
  </div>
</section>
<section id="premios" class="wrap section">
  <div class="section-heading">
    <div><span class="eyebrow">PARTICIPÁ Y AYUDÁ</span>
      <h2>Premios con <em>propósito.</em></h2>
    </div>
    <p>Con tu colaboración participás por estos premios y ayudás a impulsar a Melanie en su camino.</p>
  </div>
  <div class="prizes">
    <?php foreach (['1er' => ['Primer premio', 'Smart TV Panavox de 40 pulgadas'], '2do' => ['Segundo premio', 'Servicio de kapping gel y estética de pies'], '3er' => ['Tercer premio', 'Extensiones soft gel con esmaltado semipermanente']] as $file => [$label, $description]): ?>
      <article class="prize"><img src="assets/premios/<?= $file ?>-premio.jpeg" alt="<?= $label ?>">
        <div><span>RIFA SOLIDARIA</span>
          <h3><?= $label ?></h3>
          <p><?= $description ?></p>
        </div>
      </article><?php endforeach; ?>
  </div>
</section>
<section class="videos section">
  <div class="wrap"><span class="eyebrow">MIRÁ Y COMPARTÍ</span>
    <h2>Conocé más de <em>esta historia.</em></h2>
    <div class="video-grid">
      <div><video controls preload="metadata" playsinline src="assets/video-apoyanos.mp4"></video>
        <h3>Apoyanos</h3>
      </div>
      <div><video controls preload="metadata" playsinline src="assets/video-vivo-tv.mp4"></video>
        <h3>En vivo en TV</h3>
      </div>
    </div>
  </div>
</section>
<section id="apoyar" class="wrap section">
  <div class="support">
    <div><span class="eyebrow">CADA APORTE CUENTA</span>
      <h2>Sumate a este <em>sueño.</em></h2>
      <p>El número de la rifa cuesta <strong>$ 150</strong> y el sorteo será con la Lotería de fin de año.</p>
      <p>También podés colaborar a través de los siguientes medios:</p><a class="button"
        href="https://www.paypal.com/ncp/payment/K5MVTFRLMJUCN" target="_blank" rel="noopener noreferrer">Colaborar con
        PayPal ↗</a>
    </div>
    <div class="accounts">
      <h3>Otras formas de colaborar</h3>
      <div><strong>Banco Itaú · USD</strong><span>Caja de ahorro Nº 8576155 - Juan Porta</span></div>
      <div><strong>Banco Itaú · UYU</strong><span>Caja de ahorro Nº 9546076 - Juan Porta</span></div>
      <div><strong>Midinero</strong><span>Cuenta Nº 9200909 - Juan Porta</span></div>
      <div><strong>Prex Uruguay</strong><span>Juan Porta - 1473541</span></div>
      <div><strong>Prex Argentina</strong><span>12388161 - Juan Porta</span></div>
    </div>
  </div>
</section>

<section id="rifa" class="wrap section raffle"><span class="eyebrow">ELEGÍ TUS NÚMEROS</span>
  <h2>Participá de la <em>rifa.</em></h2>
  <p>Cada número cuesta $150. Seleccioná los que quieras y completá tus datos.</p>
  <div id="rifa-status" role="status"></div>
  <div id="rifa-content" hidden>
    <form id="rifa-search" class="raffle-search"><label for="buscar-numero">Buscar número</label><input
        id="buscar-numero" type="number" min="0" placeholder="Número"><button type="submit">Buscar</button></form>
    <div id="numeros" class="number-grid"></div>
    <div class="pagination"><button id="anterior" type="button">← Anterior</button><span id="pagina"></span><button
        id="siguiente" type="button">Siguiente →</button></div>
    <div id="barra-compra" class="purchase-bar" hidden>
      <p id="seleccion"></p><button id="comprar" class="button" type="button">Confirmar compra</button>
    </div>
    <form id="compra-form" class="purchase-form" hidden>
      <h3>Datos de contacto</h3><label>Nombre <input name="nombre" autocomplete="given-name" pattern=".*\S.*" required></label><label>Apellido <input name="apellido" autocomplete="family-name" pattern=".*\S.*" required></label><label>Teléfono <input name="tel1"
          type="tel" autocomplete="tel" pattern=".*\S.*" required></label><label>Teléfono alternativo <input name="tel2" type="tel"></label><label>Mensaje
        <textarea name="mensaje"></textarea></label>
      <p id="total"></p>
      <p>Elegí cómo querés pagar. Al continuar se registrarán tus números.</p>
      <div class="payment-options"><button class="button" type="submit" name="metodo" value="manual">Quiero ayuda para
          pagar</button><button class="button" type="submit" name="metodo" value="online" id="pago-online">Pagar con
          Mercado Pago</button></div>
      <p id="pago-estado" role="status" aria-live="polite"></p><div id="acciones-venta" hidden><button class="button" type="button" id="ayuda-venta">Quiero ayuda para pagar</button> <a class="button" href="#apoyar">Ver medios de pago</a></div><button class="button" type="button" id="reintentar-pago" hidden>Reintentar
        pago online</button>
    </form>
  </div>
</section>
