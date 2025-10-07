
        // Elementos del DOM
        const origenInput = document.querySelector('#origen');
        const destinoInput = document.querySelector('#destino');
        const pasajeroInput = document.querySelector('#pasajero');
        const emailInput = document.querySelector('#email');
        const fechaSalidaInput = document.querySelector('#fechaSalida');
        const horaSalidaInput = document.querySelector('#horaSalida');
        const numeroVueloInput = document.querySelector('#numeroVuelo');
        const asientoInput = document.querySelector('#asiento');
        const precioInput = document.querySelector('#precio');
        const formulario = document.querySelector('#nueva-reserva');
        const contenedorReservas = document.querySelector('#reservas');
        let editar;

        // Clase para gestionar reservas
        class Reservas {
            constructor(){
                this.reservas = []
            }
            
            agregarReserva(reserva){
                this.reservas = [...this.reservas, reserva];
                console.log(this.reservas);
            }

            eliminarReserva(id){
                this.reservas = this.reservas.filter(reserva => reserva.id !== id);
            }

            editarReserva(reservaAct){
                this.reservas = this.reservas.map(reserva => reserva.id === reservaAct.id ? reservaAct : reserva);
            }
        }

        // Clase para la interfaz de usuario
        class UI {
            imprimirAlerta(mensaje, tipo){
                const divMensaje = document.createElement('div');
                divMensaje.classList.add('text-center', 'alert', 'd-block', 'col-12');

                if(tipo === 'error'){
                    divMensaje.classList.add('alert-danger');
                } else {
                    divMensaje.classList.add('alert-success');
                }

                divMensaje.textContent = mensaje;
                
                const contenido = document.querySelector('#contenido');
                const agregarReservaDiv = document.querySelector('.agregar-reserva');
                contenido.insertBefore(divMensaje, agregarReservaDiv);

                setTimeout(() => {
                    divMensaje.remove();
                }, 5000);
            }

            imprimirReservas({reservas}){
                // Limpiar reservas anteriores
                while(contenedorReservas.firstChild) {
                    contenedorReservas.removeChild(contenedorReservas.firstChild);
                }

                reservas.forEach(reserva => {
                    const {origen, destino, pasajero, email, fechaSalida, horaSalida, numeroVuelo, asiento, precio, id} = reserva;
                    
                    const divReserva = document.createElement('li');
                    divReserva.classList.add('list-group-item', 'reserva-item', 'p-3', 'mb-3');
                    divReserva.dataset.id = id;
                
                    // Ruta del vuelo
                    const rutaDiv = document.createElement('div');
                    rutaDiv.classList.add('flight-route');
                    
                    const origenDestino = document.createElement('h5');
                    origenDestino.innerHTML = `<i class="fas fa-plane-departure flight-icon"></i> ${origen} <i class="fas fa-long-arrow-alt-right mx-2"></i> <i class="fas fa-plane-arrival flight-icon"></i> ${destino}`;
                    
                    rutaDiv.appendChild(origenDestino);
                    
                    // Detalles del vuelo
                    const detallesDiv = document.createElement('div');
                    detallesDiv.classList.add('flight-details');
                    
                    const pasajeroParrafo = document.createElement('p');
                    pasajeroParrafo.innerHTML = `<i class="fas fa-user flight-icon"></i> <strong>Pasajero:</strong> ${pasajero}`;
                    
                    const emailParrafo = document.createElement('p');
                    emailParrafo.innerHTML = `<i class="fas fa-envelope flight-icon"></i> <strong>Email:</strong> ${email}`;
                    
                    const fechaParrafo = document.createElement('p');
                    fechaParrafo.innerHTML = `<i class="fas fa-calendar-alt flight-icon"></i> <strong>Fecha:</strong> ${fechaSalida}`;
                    
                    const horaParrafo = document.createElement('p');
                    horaParrafo.innerHTML = `<i class="fas fa-clock flight-icon"></i> <strong>Hora:</strong> ${horaSalida}`;
                    
                    const vueloParrafo = document.createElement('p');
                    vueloParrafo.innerHTML = `<i class="fas fa-ticket-alt flight-icon"></i> <strong>Vuelo:</strong> ${numeroVuelo}`;
                    
                    const asientoParrafo = document.createElement('p');
                    asientoParrafo.innerHTML = `<i class="fas fa-chair flight-icon"></i> <strong>Asiento:</strong> ${asiento}`;
                    
                    const precioParrafo = document.createElement('p');
                    precioParrafo.innerHTML = `<span class="price-tag">$${precio}</span>`;
                    
                    detallesDiv.appendChild(pasajeroParrafo);
                    detallesDiv.appendChild(emailParrafo);
                    detallesDiv.appendChild(fechaParrafo);
                    detallesDiv.appendChild(horaParrafo);
                    detallesDiv.appendChild(vueloParrafo);
                    detallesDiv.appendChild(asientoParrafo);
                    detallesDiv.appendChild(precioParrafo);
                    
                    // Botones de acción
                    const botonesDiv = document.createElement('div');
                    botonesDiv.classList.add('d-flex', 'justify-content-end', 'mt-3');
                    
                    // Botón para eliminar reserva
                    const btnEliminar = document.createElement('button');
                    btnEliminar.classList.add('btn', 'btn-danger', 'me-2');
                    btnEliminar.innerHTML = '<i class="fas fa-trash me-1"></i> Cancelar';
                    btnEliminar.onclick = () => eliminarReserva(id);
                    
                    // Botón para editar reserva
                    const btnEditar = document.createElement('button');
                    btnEditar.classList.add('btn', 'btn-info');
                    btnEditar.innerHTML = '<i class="fas fa-edit me-1"></i> Modificar';
                    btnEditar.onclick =  () => cargarEdicion(reserva);
                    
                    botonesDiv.appendChild(btnEliminar);
                    botonesDiv.appendChild(btnEditar);
                    
                    divReserva.appendChild(rutaDiv);
                    divReserva.appendChild(detallesDiv);
                    divReserva.appendChild(botonesDiv);

                    contenedorReservas.appendChild(divReserva);
                });
            }
        }

        const administrarReservas = new Reservas();
        const ui = new UI();

        // Objeto para la reserva
        const reservaObj = {
            origen: '',
            destino: '',
            pasajero: '',
            email: '',
            fechaSalida: '',
            horaSalida: '',
            numeroVuelo: '',
            asiento: '',
            precio: ''
        };

        // Event Listeners
        eventListeners();

        function eventListeners() {
            origenInput.addEventListener('input', datosReserva);
            destinoInput.addEventListener('input', datosReserva);
            pasajeroInput.addEventListener('input', datosReserva);
            emailInput.addEventListener('input', datosReserva);
            fechaSalidaInput.addEventListener('input', datosReserva);
            horaSalidaInput.addEventListener('input', datosReserva);
            numeroVueloInput.addEventListener('input', datosReserva);
            asientoInput.addEventListener('input', datosReserva);
            precioInput.addEventListener('input', datosReserva);
            formulario.addEventListener('submit', nuevaReserva);
        }

        function datosReserva(e) {
            reservaObj[e.target.name] = e.target.value;
        }

        function nuevaReserva(e) {
            e.preventDefault();
           
            const {origen, destino, pasajero, email, fechaSalida, horaSalida, numeroVuelo, asiento, precio} = reservaObj;

            if(origen === '' || destino === '' || pasajero === '' || email === '' || fechaSalida === '' || 
               horaSalida === '' || numeroVuelo === '' || asiento === '' || precio === '') {
                ui.imprimirAlerta('Todos los campos son obligatorios', 'error');
                return;
            }
            
            if(editar) {
                console.log('Modo edición');
                formulario.querySelector('button[type="submit"]').innerHTML = '<i class="fas fa-plane me-2"></i>Reservar Vuelo';
                editar = false;

                administrarReservas.editarReserva({...reservaObj});
                ui.imprimirAlerta('Reserva modificada correctamente', 'success');
            } else {
                reservaObj.id = Date.now();
                administrarReservas.agregarReserva({...reservaObj});
                ui.imprimirAlerta('Reserva creada exitosamente', 'success');
            }
            
            formulario.reset();
            reiniciarObjeto();
            ui.imprimirReservas(administrarReservas);
        }

        function reiniciarObjeto() {
            reservaObj.origen = '';
            reservaObj.destino = '';
            reservaObj.pasajero = '';
            reservaObj.email = '';
            reservaObj.fechaSalida = '';
            reservaObj.horaSalida = '';
            reservaObj.numeroVuelo = '';
            reservaObj.asiento = '';
            reservaObj.precio = '';
        } 

        function eliminarReserva(id) {
            administrarReservas.eliminarReserva(id);
            ui.imprimirAlerta('La reserva ha sido cancelada');
            // Actualizar el HTML
            ui.imprimirReservas(administrarReservas);
        }

        function cargarEdicion(reserva) {
            const {origen, destino, pasajero, email, fechaSalida, horaSalida, numeroVuelo, asiento, precio, id} = reserva;

            // Llenar los inputs
            origenInput.value = origen;
            destinoInput.value = destino;
            pasajeroInput.value = pasajero;
            emailInput.value = email;
            fechaSalidaInput.value = fechaSalida;
            horaSalidaInput.value = horaSalida;
            numeroVueloInput.value = numeroVuelo;
            asientoInput.value = asiento;
            precioInput.value = precio;

            // Llenar el objeto
            reservaObj.origen = origen;
            reservaObj.destino = destino;
            reservaObj.pasajero = pasajero;
            reservaObj.email = email;
            reservaObj.fechaSalida = fechaSalida;
            reservaObj.horaSalida = horaSalida;
            reservaObj.numeroVuelo = numeroVuelo;
            reservaObj.asiento = asiento;
            reservaObj.precio = precio;
            reservaObj.id = id;

            // Cambiar el texto del botón
            formulario.querySelector('button[type="submit"]').innerHTML = '<i class="fas fa-save me-2"></i>Guardar Cambios';
            editar = true;
        }

        // Establecer fecha mínima como hoy
        const today = new Date().toISOString().split('T')[0];
        fechaSalidaInput.setAttribute('min', today);