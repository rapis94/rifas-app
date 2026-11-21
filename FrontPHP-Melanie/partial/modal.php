<div id="modalVenta" class="modal-overlay" style="display:none;">
    <div class="modal-box">
        <button type="button" id="cerrarModal" class="modal-cerrar">&times;</button>

        <h2 class="text-2xl font-black mb-4">Confirmar compra</h2>

        <form id="formVenta" class="flex flex-col gap-4">
            <div class="form-control">
                <label for="nombre">Nombre</label>
                <input type="text" id="nombre" name="nombre" required>
            </div>

            <div class="form-control">
                <label for="tel1">Teléfono</label>
                <input type="tel" id="tel1" name="tel1" required>
            </div>

            <div class="form-control">
                <label for="tel2">Teléfono alternativo (opcional)</label>
                <input type="tel" id="tel2" name="tel2">
            </div>

            <div class="form-control">
                <label for="mensaje">Mensaje (opcional)</label>
                <textarea id="mensaje" name="mensaje"></textarea>
            </div>

            <div class="">
                <b>Números seleccionados:</b> <span id="cantidadSeleccionados">0</span>
                <br>
            </div>
            <div class="text-2xl">
                <b>Total: $<span id="total">0</span></b>

            </div>
            <div class="flex gap-2">
                <button class="bg-yellow-600 text-white w-full p-4 font-bold" type="button" onclick="ayudaPagar();">Quiero que me <br>ayuden a
                    pagar</button>
                <button class="bg-green-600 text-white w-full p-4 font-bold" type="button" onclick="pagarOnline();">Quiero pagar online</button>
            </div>
        </form>
    </div>
</div>