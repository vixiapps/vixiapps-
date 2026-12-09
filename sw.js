<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>VIXI • App Pasajero</title>
  <link id="vixiManifestLink" rel="manifest" href="./manifest.json" />
  <link id="vixiFaviconLink" rel="icon" type="image/jpeg" href="./logopasajero.jpeg" />
  <link id="vixiAppleIconLink" rel="apple-touch-icon" href="./logopasajero.jpeg" />
  <meta name="theme-color" content="#101242" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="VIXI Pasajero" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body { background: #F4F6FA; color: #101742; padding-bottom: 24px; top: 0 !important; }
    .goog-te-banner-frame.skiptranslate, .goog-te-gadget-icon { display: none !important; }

    .header {
      background: #101242;
      color: #fff;
      padding: 12px 14px;
      border-bottom-left-radius: 22px;
      border-bottom-right-radius: 22px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .header-brand { display: flex; align-items: center; gap: 10px; }
    .header h1 { font-size: 19px; font-weight: 800; line-height: 1.1; }
    .header .sub-brand { font-size: 11px; opacity: 0.88; display: block; }
    .header-controls {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: nowrap;
      width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .header-controls::-webkit-scrollbar { display: none; }
    .pill-header {
      background: rgba(255,255,255,0.14);
      border: 1px solid rgba(255,255,255,0.35);
      color: #fff;
      padding: 6px 7px;
      border-radius: 10px;
      font-size: 11px;
      font-weight: 700;
      flex: 1 1 0;
      min-width: 0;
      max-width: none;
      height: 32px;
      cursor: pointer;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .pill-header option { color: #101742; background: #fff; }
    .btn-descargar-header {
      background: #22C55E;
      color: #052E16;
      border: none;
      padding: 6px 9px;
      border-radius: 10px;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
      height: 32px;
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .onboarding-overlay {
      position: fixed;
      inset: 0;
      background: rgba(16, 18, 66, 0.92);
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 14px;
      overflow-y: auto;
    }
    .onboarding-modal {
      background: #fff;
      color: #101742;
      width: 100%;
      max-width: 560px;
      max-height: 92vh;
      overflow-y: auto;
      border-radius: 20px;
      padding: 18px;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
      border: 2px solid #38BDF8;
    }
    .terminos-box {
      background: #F8FAFC;
      border: 1.5px solid #CBD5E1;
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 12px;
      line-height: 1.45;
      color: #334155;
      max-height: 135px;
      overflow-y: auto;
      margin-top: 8px;
    }
    .doc-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-top: 8px;
    }
    @media (max-width: 520px) {
      .doc-grid { grid-template-columns: 1fr; }
    }
    .doc-card {
      border: 1.5px dashed #94A3B8;
      border-radius: 12px;
      padding: 8px;
      background: #F8FAFC;
      text-align: center;
      font-size: 11px;
    }
    .doc-preview {
      width: 100%;
      height: 76px;
      object-fit: cover;
      border-radius: 8px;
      margin-top: 6px;
      display: none;
      border: 1px solid #CBD5E1;
    }
    .check-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-top: 12px;
      font-size: 12px;
      font-weight: 700;
      color: #101742;
      cursor: pointer;
    }
    .check-row input[type="checkbox"] {
      width: 18px;
      height: 18px;
      margin-top: 1px;
      flex: 0 0 auto;
      cursor: pointer;
    }

    .pasajero-verificado-bar {
      background: #ECFDF5;
      border: 1.5px solid #86EFAC;
      color: #064E3B;
      border-radius: 12px;
      padding: 8px 10px;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 12px;
    }
    .pasajero-verificado-left { display: flex; align-items: center; gap: 8px; }
    .pasajero-avatar-mini {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid #16A34A;
      background: #fff;
    }

    .card { background: #fff; margin: 14px auto; max-width: 680px; padding: 16px; border-radius: 18px; box-shadow: 0 4px 14px rgba(16,23,66,0.06); }
    label { font-size: 12px; font-weight: 700; color: #64748B; display: block; margin-bottom: 5px; margin-top: 10px; }
    input, select, textarea { width: 100%; padding: 12px; border: 1.5px solid #CBD5E1; border-radius: 12px; font-size: 15px; outline: none; background: #fff; font-family: inherit; }
    input:focus, select:focus, textarea:focus { border-color: #2563EB; }
    .vehiculos { display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; }
    .veh-btn { flex: 1; min-width: 100px; padding: 11px 8px; border: 2px solid #E2E8F0; border-radius: 12px; background: #fff; font-weight: 700; font-size: 13px; cursor: pointer; text-align: center; }
    .veh-btn.active { border-color: #101242; background: #EEF2FF; color: #101242; }
    .btn { width: 100%; padding: 14px; border: none; border-radius: 14px; font-size: 16px; font-weight: 800; cursor: pointer; margin-top: 12px; }
    .btn-primary { background: #101242; color: #fff; }
    .btn-blue { background: #38BDF8; color: #0F172A; }
    .btn-danger { background: #EF4444; color: #fff; }
    .btn-seguridad { background: #16A34A; color: #fff; padding: 12px; border: none; border-radius: 12px; font-size: 14px; font-weight: 800; width: 100%; margin-top: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; }
    .btn-gps { background: #E2E8F0; color: #101742; padding: 8px 12px; border-radius: 10px; border: none; font-size: 12px; font-weight: 700; margin-top: 6px; cursor: pointer; }
    .btn-mini { background: #F1F5F9; color: #101742; padding: 8px 12px; border-radius: 10px; border: 1px solid #CBD5E1; font-size: 12px; font-weight: 700; cursor: pointer; }

    #map { width: 100%; height: 280px; border-radius: 14px; margin-top: 12px; z-index: 1; background: #E2E8F0; }
    .resumen { background: #F8FAFC; border: 1.5px solid #E2E8F0; border-radius: 14px; padding: 14px; margin-top: 12px; display: none; }
    .resumen p { font-size: 14px; margin-bottom: 5px; }
    .precio-big { font-size: 22px; font-weight: 900; color: #101242; margin-top: 8px; padding-top: 8px; border-top: 1px dashed #CBD5E1; }

    .ruta-box { background: #EEF2FF; border: 1.5px solid #C7D2FE; border-radius: 14px; padding: 12px; margin-top: 10px; display: none; }
    .viaje-pub-item { background: #fff; border: 1px solid #CBD5E1; border-radius: 12px; padding: 12px; margin-top: 10px; font-size: 12px; line-height: 1.45; }
    .tramo-pill { display: inline-block; background: #EFF6FF; border: 1px solid #BFDBFE; color: #1E3A8A; padding: 7px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; margin-top: 5px; margin-right: 4px; cursor: pointer; text-align: left; }
    .pedido-abierto-box { background: #F8FAFC; border: 1.5px solid #94A3B8; border-radius: 12px; padding: 12px; margin-top: 12px; }

    .chofer-asignado-card {
      background: #EFF6FF; border: 1.5px solid #93C5FD; color: #101742;
      border-radius: 12px; padding: 10px; margin-top: 10px; display: none;
    }
    .chofer-fotos-row { display: flex; align-items: center; gap: 10px; margin-top: 4px; }
    .chofer-foto-perfil { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; border: 2px solid #101242; background: #fff; }
    .chofer-foto-auto { width: 82px; height: 52px; border-radius: 8px; object-fit: cover; border: 1.5px solid #64748B; background: #fff; }

    .codigo-viaje-box { background: #ECFDF5; border: 2px solid #16A34A; color: #064E3B; padding: 12px; border-radius: 12px; margin-top: 10px; display: none; }
    .codigo-entrega-box { background: #FEF3C7; border: 2px solid #F59E0B; color: #78350F; padding: 12px; border-radius: 12px; margin-top: 10px; display: none; }
    .aviso-ausente-cadete-box { background: #FEF2F2; border: 2px solid #DC2626; color: #7F1D1D; padding: 12px; border-radius: 12px; margin-top: 10px; display: none; }
    .codigo-boleto-box { background: #DBEAFE; border: 2px solid #2563EB; color: #1E3A8A; padding: 12px; border-radius: 12px; margin-top: 10px; display: none; }
    .retorno-box { background: #FEE2E2; border: 2px solid #DC2626; color: #7F1D1D; padding: 12px; border-radius: 12px; margin-top: 10px; display: none; }

    .bloqueo-cuenta-box {
      background: #FEF2F2; border: 2px solid #DC2626; color: #7F1D1D;
      padding: 14px; border-radius: 14px; margin-bottom: 12px; display: none;
    }
    .datos-cobro-box {
      background: #fff; border: 1px dashed #DC2626; border-radius: 10px;
      padding: 10px; margin-top: 8px; font-size: 12px; color: #101742; line-height: 1.45;
    }

    .estado-box { background: #101242; color: #fff; padding: 16px; border-radius: 16px; margin-top: 14px; display: none; border: 2px solid #38BDF8; }
    .pulso-busqueda { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #22C55E; margin-right: 8px; animation: pulsoVixi 1.2s infinite; }
    @keyframes pulsoVixi {
      0% { transform: scale(0.9); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
      70% { transform: scale(1.1); box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
      100% { transform: scale(0.9); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
    }

    .calif-fin-box { background: #EEF2FF; border: 2px solid #3B82F6; color: #101742; border-radius: 14px; padding: 14px; margin-top: 12px; display: none; }
    .soporte-box { background: #F8FAFC; border: 1.5px solid #CBD5E1; border-radius: 14px; padding: 12px; margin-top: 12px; }
    .comercios-box { background: #F8FAFC; border: 1.5px solid #E2E8F0; border-radius: 14px; padding: 12px; margin-top: 14px; }
    .comercio-item { background: #fff; border: 1px solid #CBD5E1; border-radius: 12px; padding: 10px; margin-top: 8px; font-size: 12px; }
    .seguridad-box { background: #F0FDF4; border: 1.5px solid #BBF7D0; border-radius: 14px; padding: 12px; margin-top: 14px; }
  </style>
</head>
<body>
  <div id="google_translate_element" style="display:none;"></div>

  <div id="modalCondicionesRegistro" class="onboarding-overlay" role="dialog" aria-modal="true" aria-labelledby="tituloOnboardingVixi">
    <div class="onboarding-modal">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="./logopasajero.jpeg" alt="VIXI Pasajero" style="width:44px;height:44px;border-radius:12px;object-fit:cover;border:2px solid #101242;" onerror="this.style.display='none'" />
        <div>
          <h2 id="tituloOnboardingVixi" style="font-size:18px;font-weight:900;color:#101242;">Condiciones de Uso y Verificación de Pasajero</h2>
          <p style="font-size:12px;color:#475569;">Completá tu registro para ingresar a VIXI y mostrar tu identidad verificada al chofer.</p>
        </div>
      </div>

      <div class="terminos-box">
        <strong>Condiciones de Uso — VIXI App Pasajero:</strong><br />
        1. Declarás que los datos personales, DNI (frente y dorso) y foto de perfil cargados son reales y corresponden a tu identidad.<br />
        2. Tu nombre y foto de perfil verificados se compartirán con el conductor o cadete asignado para seguridad mutua durante el servicio.<br />
        3. En viajes urbanos y cadetería debés entregar el código de 4 dígitos correspondiente al inicio del traslado o retiro; en larga distancia debés respetar horarios y reservas.<br />
        4. El uso indebido, inasistencias reiteradas o falta de pago de retornos habilitados puede suspender temporalmente la cuenta hasta su regularización.
      </div>

      <label for="regNombrePasajero">Nombre y apellido completo</label>
      <input type="text" id="regNombrePasajero" placeholder="Ej: Juan Pérez" />

      <label for="regDniNumero">Número de DNI</label>
      <input type="text" id="regDniNumero" placeholder="Ej: 30123456" />

      <label style="margin-top:10px;">Documentación obligatoria (DNI frente, DNI dorso y foto de perfil)</label>
      <div class="doc-grid">
        <div class="doc-card">
          <strong>DNI Frente</strong>
          <input type="file" id="fileDniFrente" accept="image/*" style="margin-top:6px;padding:6px;font-size:11px;" onchange="previsualizarDoc('fileDniFrente', 'prevDniFrente', 'dniFrente')" />
          <img id="prevDniFrente" class="doc-preview" alt="DNI Frente" />
        </div>
        <div class="doc-card">
          <strong>DNI Dorso</strong>
          <input type="file" id="fileDniDorso" accept="image/*" style="margin-top:6px;padding:6px;font-size:11px;" onchange="previsualizarDoc('fileDniDorso', 'prevDniDorso', 'dniDorso')" />
          <img id="prevDniDorso" class="doc-preview" alt="DNI Dorso" />
        </div>
        <div class="doc-card">
          <strong>Foto de perfil</strong>
          <input type="file" id="fileFotoPerfil" accept="image/*" style="margin-top:6px;padding:6px;font-size:11px;" onchange="previsualizarDoc('fileFotoPerfil', 'prevFotoPerfil', 'fotoPerfil')" />
          <img id="prevFotoPerfil" class="doc-preview" alt="Foto de perfil" />
        </div>
      </div>

      <label class="check-row" for="chkAceptaCondiciones">
        <input type="checkbox" id="chkAceptaCondiciones" />
        <span>Acepto las Condiciones de Uso de VIXI y autorizo mostrar mi nombre y foto de perfil verificados al chofer asignado.</span>
      </label>

      <div id="errorRegistroPasajero" style="color:#DC2626;font-size:12px;font-weight:700;margin-top:8px;min-height:16px;"></div>

      <button type="button" class="btn btn-primary" onclick="completarRegistroPasajero()">✅ Aceptar condiciones e ingresar a VIXI</button>
    </div>
  </div>

  <div class="header">
    <div class="header-brand">
      <img src="./logopasajero.jpeg" alt="VIXI Pasajero" style="width:42px;height:42px;border-radius:12px;object-fit:cover;background:#101242;" onerror="this.style.display='none'" />
      <div>
        <h1>VIXI</h1>
        <span class="sub-brand">App Pasajero</span>
      </div>
    </div>

    <div class="header-controls">
      <button type="button" id="btnDescargarAppHeader" class="btn-descargar-header" onclick="descargarAppPasajero()">📲 Instalar en teléfono</button>
      <select id="paisHeaderSelect" class="pill-header" aria-label="País y moneda" onchange="onSeleccionarPaisHeader(this.value)"></select>
      <select id="idiomaHeaderSelect" class="pill-header" aria-label="Idioma" onchange="cambiarIdiomaApp(this.value)"></select>
    </div>
  </div>

  <div class="card" id="formCard">
    <div id="barraPasajeroVerificado" class="pasajero-verificado-bar" style="display:none;">
      <div class="pasajero-verificado-left">
        <img id="avatarPasajeroVerificado" class="pasajero-avatar-mini" src="./logopasajero.jpeg" alt="Perfil" onerror="this.style.display='none'" />
        <div>
          <strong id="nombrePasajeroVerificadoLbl" style="color:#064E3B;">Pasajero verificado</strong><br />
          <span id="dniPasajeroVerificadoLbl" style="color:#047857;font-size:11px;">DNI frente/dorso y condiciones aceptadas</span>
        </div>
      </div>
      <button type="button" class="btn-mini" onclick="abrirModalCondicionesRegistro()">🪪 Mi registro</button>
    </div>

    <div id="bannerSuspensionPasajero" class="bloqueo-cuenta-box">
      <strong style="font-size:14px; display:block;">🔒 Cuenta bloqueada para reservar o pedir viajes</strong>
      <p id="motivoSuspensionPasajero" style="font-size:12px; margin-top:4px; line-height:1.4;">
        Tu cuenta está bloqueada por 3 inasistencias/cancelaciones en larga distancia. Para desbloquearla debés abonar la suma de $3.000 ARS.
      </p>

      <label for="medioPagoPenalidad" style="margin-top:8px; color:#7F1D1D;">Elegí cómo abonar los $3.000 ARS</label>
      <select id="medioPagoPenalidad" onchange="onCambiarMedioPagoPenalidad()" style="padding:9px; font-size:13px;">
        <option value="transferencia">🏦 Transferencia bancaria / billetera (Lemon)</option>
        <option value="tarjeta">💳 Tarjeta de débito / crédito</option>
      </select>

      <div id="boxDatosTransferencia" class="datos-cobro-box">
        <strong>Datos de cuenta para transferir ($3.000 ARS):</strong><br />
        <strong id="datoCuentaAdminTxt">Cuenta Principal VIXI (Lemon) • Alias: njv2026 • CVU: 0000168300000015976372 • Monedas: ARS, USDT, USDC, BTC</strong>
      </div>

      <div id="boxDatosTarjeta" class="datos-cobro-box" style="display:none;">
        <strong style="display:block; margin-bottom:6px;">Pago con tarjeta ($3.000 ARS):</strong>
        <input type="text" id="tarjetaNumeroSim" placeholder="Número de tarjeta" style="padding:8px; font-size:12px; margin-bottom:6px;" />
        <div style="display:flex; gap:6px;">
          <input type="text" id="tarjetaVtoSim" placeholder="MM/AA" style="padding:8px; font-size:12px;" />
          <input type="text" id="tarjetaCvvSim" placeholder="CVV" style="padding:8px; font-size:12px;" />
        </div>
      </div>

      <p id="codigoDesbloqueoAdminInfo" style="font-size:12px; margin-top:8px; font-weight:800; color:#991B1B;"></p>
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
        <input type="text" id="inputCodigoDesbloqueo" placeholder="Código de desbloqueo" style="flex:1; min-width:140px; padding:9px; font-size:13px; font-weight:800; color:#101742;" />
        <button type="button" class="btn-mini" style="background:#101242; color:#fff;" onclick="validarCodigoDesbloqueo()">🔓 Validar código y desbloquear</button>
        <button type="button" class="btn-mini" style="background:#FEF08A; color:#101742;" onclick="generarCodigoDesbloqueoAdmin()">🔑 Generar código (Admin)</button>
      </div>
    </div>

    <label style="margin-top:0;">Modalidad</label>
    <div class="vehiculos" style="margin-top:4px;margin-bottom:10px;">
      <button type="button" id="btnServViaje" class="veh-btn active" onclick="selServicio('viaje')">🧍 Viaje urbano</button>
      <button type="button" id="btnServCadeteria" class="veh-btn" onclick="selServicio('cadeteria')">📦 Cadetería</button>
      <button type="button" id="btnServRuta" class="veh-btn" onclick="selServicio('ruta')">👥👥 Larga distancia</button>
    </div>

    <div id="bloqueUrbanoCadeteria">
      <label for="origen">¿De dónde salís? (Origen)</label>
      <input type="text" id="origen" placeholder="Detectando tu ubicación actual..." oninput="programarCalculoAutomatico()" />
      <button type="button" class="btn-gps" onclick="detectarUbicacionAutomatica(true)">📍 Actualizar mi ubicación actual</button>

      <label for="destino">1.er destino (¿A dónde va?)</label>
      <input type="text" id="destino" placeholder="Ej: Brígido Terán 250" oninput="programarCalculoAutomatico()" />

      <div style="margin-top: 8px;">
        <button type="button" class="btn-mini" onclick="toggleNuevoDestino()">+ Agregar parada / siguiente parada</button>
        <div id="cajaNuevoDestino" style="display: none; margin-top: 6px;">
          <input type="text" id="inputNuevoDestino" placeholder="Ej: Piedrabuena 1600" />
          <button type="button" class="btn-mini" onclick="confirmarNuevoDestino()" style="margin-top:6px;">Agregar parada al mapa</button>
        </div>
        <ul id="listaDestinosExtra" style="margin-top: 6px; padding-left: 18px; font-size: 13px;"></ul>
      </div>

      <label>Vehículo</label>
      <div class="vehiculos" style="margin-top:4px;">
        <div class="veh-btn active" id="btnAuto" onclick="selVehiculo('auto')">🚗 Auto</div>
        <div class="veh-btn" id="btnMoto" onclick="selVehiculo('moto')">🛵 Moto</div>
      </div>
    </div>

    <div id="bloqueRutaOpciones" class="ruta-box">
      <strong style="font-size:13px; color:#101242; display:block;">👥👥 Larga distancia • Auto, combi o colectivo (compartido o privado)</strong>

      <label for="cantAsientosLd">Asientos a reservar (ingresá la cantidad)</label>
      <input type="number" id="cantAsientosLd" min="1" step="1" value="1" placeholder="Ej: 1, 4, 15, 45..." oninput="onCambiarCantidadAsientosLd()" />

      <label for="rutaFiltroOrigen">Sale de</label>
      <input type="text" id="rutaFiltroOrigen" placeholder="Ej: Brígido Terán 250" />
      <label for="rutaFiltroDestino">Va hasta</label>
      <input type="text" id="rutaFiltroDestino" placeholder="Ej: Termas de Río Hondo (Ruta 9)" />
      <div style="display:flex; gap:8px;">
        <div style="flex:1;">
          <label for="rutaFiltroFecha">Fecha</label>
          <input type="date" id="rutaFiltroFecha" />
        </div>
        <div style="flex:1;">
          <label for="rutaFiltroHora">Hora (24 hs)</label>
          <select id="rutaFiltroHora"></select>
        </div>
      </div>
      <button type="button" class="btn-primary" style="margin-top:10px; padding:11px; font-size:14px;" onclick="buscarDisponibilidadLargaDistancia()">🔎 Ver viajes disponibles</button>

      <div id="panelResultadosLargaDistancia">
        <div id="listaViajesRutaPublicados"></div>
      </div>

      <div class="pedido-abierto-box">
        <strong style="font-size:12px; color:#101242; display:block;">📣 Publicar pedido de viaje para todos los choferes</strong>
        <span style="font-size:11px; color:#475569;">Indicá día, hora (24 hs), de dónde salís, a dónde vas y cuántos asientos necesitás.</span>
        <div style="display:flex; gap:6px; margin-top:8px;">
          <input type="date" id="solicitudDia" style="padding:9px; font-size:12px;" />
          <select id="solicitudHora" style="padding:9px; font-size:12px;"></select>
        </div>
        <div style="display:flex; gap:6px; margin-top:6px;">
          <input type="text" id="solicitudLugarSale" placeholder="¿De qué lugar salís?" style="padding:9px; font-size:12px;" />
          <input type="text" id="solicitudLugarVa" placeholder="¿A qué lugar vas?" style="padding:9px; font-size:12px;" />
        </div>
        <button type="button" class="btn btn-primary" style="margin-top:8px; padding:10px; font-size:13px;" onclick="enviarPedidoATodosLosChoferes()">📨 Enviar a todos los choferes</button>
        <div id="estadoPedidoChoferes" style="font-size:11px; font-weight:700; color:#15803D; margin-top:6px;"></div>
      </div>
    </div>

    <button type="button" id="btnAccionMapa" class="btn btn-blue" onclick="accionPrincipalMapa()">Calcular ruta y precio</button>

    <div id="map"></div>

    <div class="resumen" id="resumenBox">
      <p><strong>Distancia:</strong> <span id="lblKm">0</span> km</p>
      <p id="lblProximosDestinosResumen" style="font-size:12px; color:#334155; display:none;"></p>
      <div class="precio-big">Monto a abonar: <span id="simboloMonedaLbl">$</span><span id="lblTotal">0</span> <span class="lbl-moneda-cod">ARS</span></div>
      <button type="button" class="btn btn-primary" id="btnPedir" onclick="pedirViaje()">Pedir</button>
    </div>

    <div class="estado-box" id="estadoCard">
      <h3><span id="indicadorPulsoEstado" class="pulso-busqueda"></span><span id="tituloEstado">Buscando conductor cercano a tu lugar...</span></h3>
      <p id="subEstado" style="font-size:14px; margin-top:6px; opacity:0.95;"></p>
      <p id="infoRecorridoVivo" style="font-size:12px; margin-top:6px; color:#A7F3D0;"></p>
      <p id="infoEstacionamientoVehiculo" style="font-size:12px; margin-top:6px; color:#FDE68A; display:none;"></p>

      <div id="choferAsignadoBox" class="chofer-asignado-card">
        <div class="chofer-fotos-row">
          <img id="fotoPerfilChoferImg" class="chofer-foto-perfil" src="./logopasajero.jpeg" alt="Chofer" onerror="this.style.display='none'" />
          <img id="fotoFrenteAutoImg" class="chofer-foto-auto" src="./logopasajero.jpeg" alt="Vehículo" onerror="this.style.display='none'" />
          <div style="font-size:12px; color:#1E293B; line-height:1.4;">
            <strong id="nombreChoferAsignado" style="font-size:14px; color:#101242;">Chofer asignado</strong><br />
            <span id="vehiculoChoferDesc" style="color:#475569;">Unidad asignada</span><br />
            <span id="reputacionChoferDeditos" style="font-weight:800; color:#15803D;">👍 0 • 👎 0</span>
          </div>
        </div>
      </div>

      <div id="codigoViajeInicioBox" class="codigo-viaje-box">
        <strong style="font-size:13px; display:block;">🔐 Entregale al chofer cuando subas a la unidad, es la referencia de tu viaje</strong>
        <div id="codigoViajeInicioValor" style="font-size:26px; font-weight:900; letter-spacing:5px; margin-top:6px;">----</div>
      </div>

      <div id="codigoEntregaBox" class="codigo-entrega-box">
        <strong style="font-size:13px; display:block;">📦 Código para el cadete (entregalo para iniciar el traslado)</strong>
        <div id="codigoEntregaValor" style="font-size:24px; font-weight:900; letter-spacing:4px; margin-top:6px;">----</div>
      </div>

      <div id="avisoDestinatarioAusenteBox" class="aviso-ausente-cadete-box">
        <strong style="font-size:13px; display:block;">⚠️ El cadete avisó que no encontró a nadie en destino</strong>
        <p style="font-size:12px; margin-top:4px; line-height:1.4;">
          Podés generar y cargar tu código de retorno al remitente para ordenar la vuelta (ida y vuelta).
        </p>
        <button type="button" class="btn-primary" style="margin-top:8px; padding:10px; font-size:13px; background:#DC2626;" onclick="activarRetornoCadeteria()">
          ↩️ Retornar al remitente
        </button>
      </div>

      <div id="retornoCadeteriaBox" class="retorno-box">
        <strong style="font-size:13px; display:block;">↩️ Retorno al remitente (Cobro ida y vuelta)</strong>
        <p id="codigoRetornoGeneradoTexto" style="font-size:12px; margin-top:4px;"></p>
        <p id="detalleCostoIdaVuelta" style="font-size:13px; font-weight:800; margin-top:6px;"></p>
        <div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;">
          <input type="text" id="inputCodigoRetornoCliente" maxlength="6" placeholder="Ingresá código de retorno" style="flex:1; min-width:140px; padding:10px; font-size:15px; font-weight:800;" />
          <button type="button" class="btn-primary" style="width:auto; margin-top:0; padding:10px 12px; font-size:12px;" onclick="confirmarCodigoRetornoCliente()">Confirmar vuelta</button>
          <button type="button" class="btn-danger" style="width:auto; margin-top:0; padding:10px 12px; font-size:12px;" onclick="rechazarPagoIdaVuelta()">No pagar ida y vuelta</button>
        </div>
      </div>

      <div id="codigoBoletoCompartidoBox" class="codigo-boleto-box">
        <strong style="font-size:13px; display:block;">🎫 Reserva confirmada • Código de boleto</strong>
        <div id="codigoBoletoValor" style="font-size:24px; font-weight:900; letter-spacing:4px; margin-top:6px;">----</div>
        <div id="detalleBoletoRuta" style="font-size:12px; margin-top:4px; font-weight:700;"></div>
      </div>

      <div id="accionesCancelacionBox" style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
        <button type="button" class="btn-danger" style="width:100%; margin-top:0; padding:10px 14px; font-size:13px;" id="btnCancelar" onclick="cancelarViaje()">Cancelar</button>
      </div>
    </div>

    <div id="calificacionFinalBox" class="calif-fin-box">
      <strong style="font-size:14px; color:#101242; display:block;">⭐ Viaje culminado • Calificá al chofer / cadete</strong>
      <div style="display:flex; gap:8px; margin-top:8px;">
        <button type="button" id="btnDedoArriba" class="veh-btn active" onclick="selDedoCalificacion('arriba')">👍 Dedito arriba</button>
        <button type="button" id="btnDedoAbajo" class="veh-btn" onclick="selDedoCalificacion('abajo')">👎 Dedito abajo</button>
      </div>
      <label for="resenaDedoPasajero" style="margin-top:8px;">Reseña (privada para administración)</label>
      <textarea id="resenaDedoPasajero" rows="2" maxlength="200" placeholder="Escribí tu reseña del viaje..." style="padding:9px; font-size:13px;"></textarea>
      <button type="button" class="btn btn-primary" style="margin-top:8px; padding:11px; font-size:14px;" onclick="enviarCalificacionFinal()">Enviar calificación</button>
    </div>

    <div class="soporte-box">
      <strong style="font-size:13px; color:#101242; display:block;">💬 Mensajero VIXI • Chofer / Cadete y Soporte</strong>
      <select id="vixiChatCanal" style="margin-top:8px; padding:9px; font-size:13px;">
        <option value="chofer_cadete">🚗 Mensajero con Chofer / Cadete (App Chofer)</option>
        <option value="larga_distancia">🛣️ Mensajero Chofer Larga Distancia (App Chofer)</option>
        <option value="soporte">🛟 Mensajero de Soporte VIXI (vixiapps@gmail.com)</option>
      </select>
      <div id="vixiChatMensajes" style="height:125px;overflow-y:auto;padding:8px;border:1px solid #e2e8f0;border-radius:10px;background:#fff;margin-top:8px;margin-bottom:8px;font-size:13px;"></div>
      <div style="display:flex;gap:6px;">
        <input id="vixiChatInput" type="text" placeholder="Escribí un mensaje..." style="flex:1;padding:9px;border-radius:10px;border:1px solid #94a3b8;font-size:13px;" />
        <button type="button" class="btn-mini" style="background:#101242;color:#fff;font-weight:700;" onclick="vixiEnviarMensaje()">Enviar</button>
      </div>
    </div>

    <div class="seguridad-box">
      <strong style="font-size:13px; color:#14532D; display:block;">🛡️ Seguridad • Seguir mi viaje (Persona de confianza)</strong>
      <div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;">
        <input type="text" id="contactoConfNombre" placeholder="Nombre de persona de confianza" style="flex:1; min-width:140px; padding:9px; font-size:13px;" oninput="guardarContactoConfianza()" />
        <input type="tel" id="contactoConfTel" placeholder="WhatsApp / Contacto" style="flex:1; min-width:140px; padding:9px; font-size:13px;" oninput="guardarContactoConfianza()" />
      </div>
      <button type="button" class="btn-seguridad" onclick="compartirSeguirViaje()">📲 Compartir "Seguir mi viaje"</button>
    </div>

    <div class="comercios-box">
      <strong style="font-size:13px; color:#101242; display:block;">🏪 Comercios adheridos</strong>
      <div id="listaComerciosPasajero">
        <div class="comercio-item">
          <strong>Comercios adheridos en tu zona</strong><br />
          <span style="color:#64748B;">Productos y direcciones habilitados en tu ubicación actual.</span>
        </div>
      </div>
    </div>
  </div>

  <footer style="max-width:680px;margin:16px auto 24px;padding:14px;border-radius:16px;background:#101242;color:#fff;text-align:center;">
    <strong style="font-size:14px;display:block;">📲 Seguinos en nuestras redes</strong>
    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px;">
      <a href="https://www.instagram.com/vixiapps" target="_blank" rel="noopener" style="flex:1;min-width:130px;padding:10px 12px;border-radius:10px;background:#E1306C;color:#fff;text-decoration:none;font-weight:700;font-size:13px;">📸 Instagram</a>
      <a href="https://www.facebook.com/share/1ACkCe6Sqm/" target="_blank" rel="noopener" style="flex:1;min-width:130px;padding:10px 12px;border-radius:10px;background:#1877F2;color:#fff;text-decoration:none;font-weight:700;font-size:13px;">📘 Facebook</a>
    </div>
  </footer>

  <script>
    const SUPABASE_URL = window.VIXI_SUPABASE_URL || "https://tfgpbrqmvfhfasjqufkwe.supabase.co";
    const SUPABASE_ANON_KEY = window.VIXI_SUPABASE_ANON_KEY || "sb_publishable_4QV3EmhE7GT0vja3PcLEQw_vPyDrqJV";
    const supabaseClient = (typeof window.supabase !== "undefined" && typeof window.supabase.createClient === "function" && SUPABASE_ANON_KEY)
      ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
      : null;

    const CUENTA_COBRO_RESPALDO = {
      id: "e8a1840f-3f13-4160-b798-281026aa7d43",
      etiqueta: "Cuenta Principal VIXI (Lemon)",
      alias: "njv2026",
      cvu: "0000168300000015976372",
      monedas_habilitadas: ["ARS", "USDT", "USDC", "BTC"]
    };

    const CORREO_SOPORTE_VIXI = "vixiapps@gmail.com";
    const BAJADA_BANDERA_ARS = 1500;
    const PRECIO_POR_KM_ARS = 600;
    const LIMITE_PULGARES_ABAJO = 20;

    const KEY_PEDIDOS_VIVOS = "vixi_pedidos_vivos_v1";
    const KEY_VIAJES_LD_PUBLICADOS = "vixi_viajes_larga_distancia_v1";
    const KEY_PEDIDOS_ABIERTOS_LD = "vixi_pedidos_abiertos_ld_v1";
    const KEY_FALTAS_RUTA = "vixi_pasajero_faltas_ruta_v1";
    const KEY_SUSPENSION = "vixi_pasajero_suspendido_v1";
    const KEY_COD_DESBLOQUEO = "vixi_codigo_desbloqueo_v1";
    const KEY_DEDITOS = "vixi_deditos_pasajero_v1";
    const KEY_DEDITOS_CHOFER = "vixi_deditos_chofer_v1";
    const KEY_IDIOMA = "vixi_idioma_seleccionado_v1";
    const KEY_PAIS = "vixi_pais_seleccionado_v1";
    const KEY_PASAJERO_REF = "vixi_pasajero_ref_id_v1";
    const KEY_PERFIL_PASAJERO = "vixi_pasajero_verificado_v1";

    let deferredInstallPrompt = null;

    function esModoAppInstaladaEnTelefono() {
      return Boolean(
        window.matchMedia("(display-mode: standalone)").matches ||
        window.matchMedia("(display-mode: fullscreen)").matches ||
        window.navigator.standalone === true
      );
    }

    function actualizarEstadoBotonInstalacion() {
      const btn = document.getElementById("btnDescargarAppHeader");
      if (!btn) return;
      btn.textContent = esModoAppInstaladaEnTelefono() ? "✅ En el teléfono" : "📲 Instalar en teléfono";
    }

    function inicializarPwaConLogoReal() {
      try {
        const fav = document.getElementById("vixiFaviconLink");
        const apple = document.getElementById("vixiAppleIconLink");
        const linkManifest = document.getElementById("vixiManifestLink");
        if (fav && (!fav.getAttribute("href") || fav.getAttribute("href").startsWith("data:"))) {
          fav.setAttribute("href", "./logopasajero.jpeg");
        }
        if (apple && (!apple.getAttribute("href") || apple.getAttribute("href").startsWith("data:"))) {
          apple.setAttribute("href", "./logopasajero.jpeg");
        }
        if (linkManifest && (!linkManifest.getAttribute("href") || linkManifest.getAttribute("href").startsWith("blob:"))) {
          linkManifest.setAttribute("href", "./manifest.json");
        }
        if ("serviceWorker" in navigator) {
          navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
        }
      } catch (e) {}
      actualizarEstadoBotonInstalacion();
    }

    window.addEventListener("beforeinstallprompt", e => {
      e.preventDefault();
      deferredInstallPrompt = e;
      actualizarEstadoBotonInstalacion();
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      actualizarEstadoBotonInstalacion();
    });

    async function descargarAppPasajero() {
      if (esModoAppInstaladaEnTelefono()) {
        alert("Ya estás usando VIXI Pasajero instalada en el teléfono.");
        return;
      }

      if (deferredInstallPrompt) {
        const promptEvent = deferredInstallPrompt;
        deferredInstallPrompt = null;
        try {
          await promptEvent.prompt();
          await promptEvent.userChoice;
        } catch (e) {}
        return;
      }

      const esIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
      if (esIos) {
        alert("En iPhone/iPad: tocá el botón Compartir y luego 'Agregar a inicio' para que quede el ícono de VIXI en el teléfono.");
      } else {
        alert("Tocá los tres puntos arriba a la derecha en Chrome y elegí 'Instalar aplicación'.");
      }
    }

    const docsTemp = { dniFrente: "", dniDorso: "", fotoPerfil: "" };

    function obtenerPerfilPasajero() {
      try {
        const raw = JSON.parse(localStorage.getItem(KEY_PERFIL_PASAJERO) || "null");
        if (raw && raw.nombre && raw.dni && raw.dniFrente && raw.dniDorso && raw.fotoPerfil && raw.aceptoCondiciones) {
          return raw;
        }
      } catch (e) {}
      return null;
    }

    function abrirModalCondicionesRegistro() {
      const actual = obtenerPerfilPasajero();
      if (actual) {
        document.getElementById("regNombrePasajero").value = actual.nombre || "";
        document.getElementById("regDniNumero").value = actual.dni || "";
        document.getElementById("chkAceptaCondiciones").checked = Boolean(actual.aceptoCondiciones);
        docsTemp.dniFrente = actual.dniFrente || "";
        docsTemp.dniDorso = actual.dniDorso || "";
        docsTemp.fotoPerfil = actual.fotoPerfil || "";
        if (docsTemp.dniFrente) {
          const p = document.getElementById("prevDniFrente");
          p.src = docsTemp.dniFrente;
          p.style.display = "block";
        }
        if (docsTemp.dniDorso) {
          const p = document.getElementById("prevDniDorso");
          p.src = docsTemp.dniDorso;
          p.style.display = "block";
        }
        if (docsTemp.fotoPerfil) {
          const p = document.getElementById("prevFotoPerfil");
          p.src = docsTemp.fotoPerfil;
          p.style.display = "block";
        }
      }
      document.getElementById("errorRegistroPasajero").textContent = "";
      document.getElementById("modalCondicionesRegistro").style.display = "flex";
    }

    function previsualizarDoc(inputId, previewId, claveDoc) {
      const input = document.getElementById(inputId);
      const prev = document.getElementById(previewId);
      const file = input?.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const dataUrl = String(ev.target?.result || "");
        docsTemp[claveDoc] = dataUrl;
        if (prev) {
          prev.src = dataUrl;
          prev.style.display = "block";
        }
      };
      reader.readAsDataURL(file);
    }

    function renderizarBarraPasajeroVerificado() {
      const perfil = obtenerPerfilPasajero();
      const barra = document.getElementById("barraPasajeroVerificado");
      if (!barra) return;
      if (!perfil) {
        barra.style.display = "none";
        return;
      }
      barra.style.display = "flex";
      document.getElementById("nombrePasajeroVerificadoLbl").textContent = "✅ " + perfil.nombre + " (Verificado)";
      document.getElementById("dniPasajeroVerificadoLbl").textContent = "DNI " + perfil.dni + " • Frente/Dorso y condiciones aceptadas";
      if (perfil.fotoPerfil) {
        document.getElementById("avatarPasajeroVerificado").src = perfil.fotoPerfil;
      }
    }

    function completarRegistroPasajero() {
      const nombre = (document.getElementById("regNombrePasajero")?.value || "").trim();
      const dni = (document.getElementById("regDniNumero")?.value || "").trim();
      const acepto = Boolean(document.getElementById("chkAceptaCondiciones")?.checked);
      const errEl = document.getElementById("errorRegistroPasajero");

      if (!nombre) {
        errEl.textContent = "Ingresá tu nombre y apellido completo.";
        return;
      }
      if (!dni) {
        errEl.textContent = "Ingresá tu número de DNI.";
        return;
      }
      if (!docsTemp.dniFrente || !docsTemp.dniDorso || !docsTemp.fotoPerfil) {
        errEl.textContent = "Debés subir DNI frente, DNI dorso y tu foto de perfil para continuar.";
        return;
      }
      if (!acepto) {
        errEl.textContent = "Debés aceptar las Condiciones de Uso para ingresar a la aplicación.";
        return;
      }

      const perfil = {
        pasajero_ref: obtenerPasajeroRef(),
        nombre,
        dni,
        dniFrente: docsTemp.dniFrente,
        dniDorso: docsTemp.dniDorso,
        fotoPerfil: docsTemp.fotoPerfil,
        aceptoCondiciones: true,
        verificado: true,
        fecha_registro: new Date().toISOString()
      };

      try {
        localStorage.setItem(KEY_PERFIL_PASAJERO, JSON.stringify(perfil));
      } catch (e) {}

      errEl.textContent = "";
      document.getElementById("modalCondicionesRegistro").style.display = "none";
      renderizarBarraPasajeroVerificado();
      refrescarMapa();
    }

    function exigirVerificacionPasajero() {
      if (!obtenerPerfilPasajero()) {
        abrirModalCondicionesRegistro();
        return false;
      }
      return true;
    }

    const PUNTOS_LARGA_DISTANCIA = {
      "brigido teran 250": { lat: -26.8275, lng: -65.1972 },
      "terminal tucuman": { lat: -26.8275, lng: -65.1972 },
      "san miguel de tucuman": { lat: -26.8275, lng: -65.1972 },
      "tucuman": { lat: -26.8275, lng: -65.1972 },
      "termas": { lat: -27.4938, lng: -64.8624 },
      "termas de rio hondo": { lat: -27.4938, lng: -64.8624 },
      "ruta 9": { lat: -27.4938, lng: -64.8624 },
      "santiago del estero": { lat: -27.7834, lng: -64.2642 },
      "peru 636": { lat: -27.7834, lng: -64.2642 },
      "la banda": { lat: -27.7314, lng: -64.2439 }
    };

    const VIAJES_PUBLICADOS_MUESTRA = [
      {
        id: "PUB-LD-1",
        publicadoPor: "Viaje publicado • Unidad habilitada",
        origen: "Brígido Terán 250 • Terminal Tucumán",
        origenCoords: { lat: -26.8275, lng: -65.1972 },
        destino: "Santiago del Estero",
        destinoCoords: { lat: -27.7834, lng: -64.2642 },
        fecha: "2026-12-09",
        hora: "14:00",
        asientosTotales: 19,
        reservas: [],
        precioAsientoCompletoArs: 12000,
        precioPrivadoCompletoArs: 190000,
        tramos: [
          {
            label: "Brígido Terán 250 → Terminal Termas de Río Hondo (Ruta 9)",
            origenTramo: "Brígido Terán 250 • Terminal Tucumán",
            destinoTramo: "Terminal Termas de Río Hondo (Ruta 9)",
            origenCoords: { lat: -26.8275, lng: -65.1972 },
            destinoCoords: { lat: -27.4938, lng: -64.8624 },
            idxSubida: 0,
            idxBajada: 1,
            precioAsientoArs: 8000,
            precioPrivadoArs: 130000
          },
          {
            label: "Terminal Termas de Río Hondo (Ruta 9) → Santiago del Estero",
            origenTramo: "Terminal Termas de Río Hondo (Ruta 9)",
            destinoTramo: "Santiago del Estero",
            origenCoords: { lat: -27.4938, lng: -64.8624 },
            destinoCoords: { lat: -27.7834, lng: -64.2642 },
            idxSubida: 1,
            idxBajada: 2,
            precioAsientoArs: 10000,
            precioPrivadoArs: 160000
          }
        ]
      }
    ];

    const PAISES_MONEDA_IDIOMA = {
      AR: { nombre: "🇦🇷 Argentina", moneda: "ARS", simbolo: "$", idioma: "es", tasaPorMilArs: 1, centro: [-26.8275, -65.1972], zona: "San Miguel de Tucumán, Tucumán, Argentina", viewbox: "-66.2,-27.9,-64.5,-26.1" },
      CL: { nombre: "🇨🇱 Chile", moneda: "CLP", simbolo: "$", idioma: "es", tasaPorMilArs: 950, centro: [-33.4489, -70.6693], zona: "Santiago, Chile", viewbox: "" },
      DE: { nombre: "🇩🇪 Alemania", moneda: "EUR", simbolo: "€", idioma: "de", tasaPorMilArs: 0.92, centro: [52.52, 13.405], zona: "Berlin, Germany", viewbox: "" },
      ES: { nombre: "🇪🇸 España", moneda: "EUR", simbolo: "€", idioma: "es", tasaPorMilArs: 0.92, centro: [40.4168, -3.7038], zona: "Madrid, Spain", viewbox: "" },
      FR: { nombre: "🇫🇷 Francia", moneda: "EUR", simbolo: "€", idioma: "fr", tasaPorMilArs: 0.92, centro: [48.8566, 2.3522], zona: "Paris, France", viewbox: "" },
      IT: { nombre: "🇮🇹 Italia", moneda: "EUR", simbolo: "€", idioma: "it", tasaPorMilArs: 0.92, centro: [41.9028, 12.4964], zona: "Roma, Italia", viewbox: "" },
      BR: { nombre: "🇧🇷 Brasil", moneda: "BRL", simbolo: "R$", idioma: "pt", tasaPorMilArs: 5.5, centro: [-23.5505, -46.6333], zona: "São Paulo, Brasil", viewbox: "" },
      US: { nombre: "🇺🇸 Estados Unidos", moneda: "USD", simbolo: "$", idioma: "en", tasaPorMilArs: 1, centro: [25.7617, -80.1918], zona: "United States", viewbox: "" },
      GB: { nombre: "🇬🇧 Reino Unido", moneda: "GBP", simbolo: "£", idioma: "en", tasaPorMilArs: 0.8, centro: [51.5074, -0.1278], zona: "United Kingdom", viewbox: "" },
      RU: { nombre: "🇷🇺 Rusia", moneda: "RUB", simbolo: "₽", idioma: "ru", tasaPorMilArs: 95, centro: [55.7558, 37.6173], zona: "Russia", viewbox: "" },
      UA: { nombre: "🇺🇦 Ucrania", moneda: "UAH", simbolo: "₴", idioma: "uk", tasaPorMilArs: 41, centro: [50.4501, 30.5234], zona: "Ukraine", viewbox: "" },
      UY: { nombre: "🇺🇾 Uruguay", moneda: "UYU", simbolo: "$U", idioma: "es", tasaPorMilArs: 42, centro: [-34.9011, -56.1645], zona: "Montevideo, Uruguay", viewbox: "" },
      PY: { nombre: "🇵🇾 Paraguay", moneda: "PYG", simbolo: "₲", idioma: "es", tasaPorMilArs: 7600, centro: [-25.2637, -57.5759], zona: "Asunción, Paraguay", viewbox: "" },
      BO: { nombre: "🇧🇴 Bolivia", moneda: "BOB", simbolo: "Bs", idioma: "es", tasaPorMilArs: 7, centro: [-16.5, -68.15], zona: "Bolivia", viewbox: "" },
      PE: { nombre: "🇵🇪 Perú", moneda: "PEN", simbolo: "S/", idioma: "es", tasaPorMilArs: 3.75, centro: [-12.0464, -77.0428], zona: "Lima, Perú", viewbox: "" },
      MX: { nombre: "🇲🇽 México", moneda: "MXN", simbolo: "$", idioma: "es", tasaPorMilArs: 20, centro: [19.4326, -99.1332], zona: "México", viewbox: "" }
    };

    const IDIOMAS_APP = [
      { code: "es", label: "Español" }, { code: "en", label: "English" }, { code: "pt", label: "Português" },
      { code: "de", label: "Deutsch" }, { code: "fr", label: "Français" }, { code: "it", label: "Italiano" },
      { code: "ru", label: "Русский" }, { code: "uk", label: "Українська" }, { code: "ar", label: "العربية" },
      { code: "zh-CN", label: "中文 (简体)" }, { code: "zh-TW", label: "中文 (繁體)" }, { code: "ja", label: "日本語" },
      { code: "ko", label: "한국어" }, { code: "hi", label: "हिन्दी" }, { code: "tr", label: "Türkçe" },
      { code: "pl", label: "Polski" }, { code: "nl", label: "Nederlands" }, { code: "sv", label: "Svenska" },
      { code: "no", label: "Norsk" }, { code: "da", label: "Dansk" }, { code: "fi", label: "Suomi" },
      { code: "el", label: "Ελληνικά" }, { code: "cs", label: "Čeština" }, { code: "sk", label: "Slovenčina" },
      { code: "ro", label: "Română" }, { code: "hu", label: "Magyar" }, { code: "bg", label: "Български" },
      { code: "hr", label: "Hrvatski" }, { code: "sr", label: "Српски" }, { code: "he", label: "עברית" },
      { code: "fa", label: "فارسی" }, { code: "th", label: "ไทย" }, { code: "vi", label: "Tiếng Việt" },
      { code: "id", label: "Bahasa Indonesia" }, { code: "ms", label: "Bahasa Melayu" }, { code: "tl", label: "Filipino" }
    ];

    let paisActual = localStorage.getItem(KEY_PAIS) || "AR";
    let zonaLocalActual = PAISES_MONEDA_IDIOMA[paisActual]?.zona || "San Miguel de Tucumán, Tucumán, Argentina";
    let tipoServicioActual = "viaje";
    let vehiculoActual = "auto";
    let dedoSeleccionado = "arriba";
    let cotizacion = null;
    let destinosExtra = [];
    let radarTimer = null;
    let radarCirculo = null;
    let marcadorVehiculo = null;
    let origenMarker = null;
    let destinoMarker = null;
    let paradaMarkers = [];
    let rutaPolyline = null;
    let rutaAcercamientoPolyline = null;
    let ultimaReservaActiva = null;
    let viajeSolicitadoActivo = false;
    let codigoRetornoActivo = null;
    let ultimoEstadoSincronizado = "";
    let ultimaParadaSincronizada = -1;

    function ocultarTarjetaEstadoPorCompleto() {
      if (radarTimer) { clearInterval(radarTimer); radarTimer = null; }
      if (radarCirculo) { try { map.removeLayer(radarCirculo); } catch (e) {} radarCirculo = null; }
      const el = document.getElementById("estadoCard");
      if (el) el.style.display = "none";
    }

    function obtenerCantidadAsientosLd() {
      const raw = Number(document.getElementById("cantAsientosLd")?.value || 1);
      if (!Number.isFinite(raw) || raw < 1) return 1;
      return Math.floor(raw);
    }

    function onCambiarCantidadAsientosLd() {
      if (tipoServicioActual === "ruta") {
        renderizarViajesLargaDistancia(obtenerCatalogoViajesLargaDistancia());
      }
    }

    function poblarReloj24Horas() {
      const ids = ["rutaFiltroHora", "solicitudHora"];
      ids.forEach(id => {
        const sel = document.getElementById(id);
        if (!sel || sel.options.length > 0) return;
        for (let h = 0; h < 24; h++) {
          for (let m = 0; m < 60; m += 15) {
            const hh = String(h).padStart(2, "0");
            const mm = String(m).padStart(2, "0");
            const val = hh + ":" + mm;
            const opt = document.createElement("option");
            opt.value = val;
            opt.textContent = val + " hs";
            sel.appendChild(opt);
          }
        }
        sel.value = "14:00";
      });
    }

    function refrescarMapa() {
      if (typeof map !== "undefined" && map) {
        setTimeout(() => { try { map.invalidateSize(); } catch (e) {} }, 120);
      }
    }

    function obtenerPasajeroRef() {
      let ref = localStorage.getItem(KEY_PASAJERO_REF);
      if (!ref) {
        ref = "pasajero_" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(KEY_PASAJERO_REF, ref);
      }
      return ref;
    }

    function obtenerCalificacionesPasajero() {
      try {
        const raw = JSON.parse(localStorage.getItem(KEY_DEDITOS) || '{"arriba":0,"abajo":0}');
        return { arriba: Number(raw.arriba || 0), abajo: Number(raw.abajo || 0) };
      } catch (e) {
        return { arriba: 0, abajo: 0 };
      }
    }

    function formatearCuentaCobro(c) {
      const monedas = Array.isArray(c.monedas_habilitadas) && c.monedas_habilitadas.length
        ? (" • Monedas: " + c.monedas_habilitadas.join(", "))
        : "";
      return [c.etiqueta, c.alias ? ("Alias: " + c.alias) : "", c.cvu ? ("CVU: " + c.cvu) : ""].filter(Boolean).join(" • ") + monedas;
    }

    async function cargarCuentaCobroDesdeSupabase() {
      const el = document.getElementById("datoCuentaAdminTxt");
      if (!el) return;
      el.textContent = formatearCuentaCobro(CUENTA_COBRO_RESPALDO);
      if (!supabaseClient) return;

      try {
        const { data, error } = await supabaseClient
          .from("config_cuentas_cobro")
          .select("id, etiqueta, alias, cvu, monedas_habilitadas, activo")
          .eq("activo", true)
          .limit(1)
          .single();

        if (!error && data) {
          el.textContent = formatearCuentaCobro(data);
        }
      } catch (e) {}
    }

    const centroInicial = PAISES_MONEDA_IDIOMA[paisActual]?.centro || [-26.8275, -65.1972];
    const map = L.map("map").setView(centroInicial, 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(map);
    window.addEventListener("resize", refrescarMapa);

    function poblarHeaderPaisIdioma() {
      const selPais = document.getElementById("paisHeaderSelect");
      if (selPais && selPais.options.length === 0) {
        Object.entries(PAISES_MONEDA_IDIOMA).forEach(([cod, cfg]) => {
          const opt = document.createElement("option");
          opt.value = cod;
          opt.textContent = cfg.nombre + " (" + cfg.moneda + ")";
          selPais.appendChild(opt);
        });
        selPais.value = paisActual;
      }

      const selIdioma = document.getElementById("idiomaHeaderSelect");
      if (selIdioma && selIdioma.options.length === 0) {
        IDIOMAS_APP.forEach(item => {
          const opt = document.createElement("option");
          opt.value = item.code;
          opt.textContent = "🌐 " + item.label;
          selIdioma.appendChild(opt);
        });
        selIdioma.value = localStorage.getItem(KEY_IDIOMA) || PAISES_MONEDA_IDIOMA[paisActual]?.idioma || "es";
      }
    }

    function actualizarEtiquetasPaisMoneda() {
      const cfg = PAISES_MONEDA_IDIOMA[paisActual] || PAISES_MONEDA_IDIOMA.AR;
      document.querySelectorAll(".lbl-moneda-cod").forEach(el => { el.textContent = cfg.moneda; });
      const sim = document.getElementById("simboloMonedaLbl");
      if (sim) sim.textContent = cfg.simbolo;
    }

    function onSeleccionarPaisHeader(nuevoPais) {
      paisActual = nuevoPais || "AR";
      localStorage.setItem(KEY_PAIS, paisActual);
      const cfg = PAISES_MONEDA_IDIOMA[paisActual] || PAISES_MONEDA_IDIOMA.AR;
      zonaLocalActual = cfg.zona;
      actualizarEtiquetasPaisMoneda();
      cambiarIdiomaApp(cfg.idioma, true);
      if (cotizacion && tipoServicioActual !== "ruta") cotizarViaje();
      else if (tipoServicioActual === "ruta") renderizarViajesLargaDistancia(obtenerCatalogoViajesLargaDistancia());
    }

    function aplicarCookieTraduccion(lang) {
      const val = lang === "es" ? "/es/es" : "/es/" + lang;
      document.cookie = "googtrans=" + val + "; path=/";
    }

    function cambiarIdiomaApp(lang, recargar = true) {
      const idioma = lang || "es";
      localStorage.setItem(KEY_IDIOMA, idioma);
      const selIdioma = document.getElementById("idiomaHeaderSelect");
      if (selIdioma) selIdioma.value = idioma;
      aplicarCookieTraduccion(idioma);
      const combo = document.querySelector(".goog-te-combo");
      if (combo) {
        combo.value = idioma;
        combo.dispatchEvent(new Event("change"));
      } else if (recargar && idioma !== "es") {
        window.location.reload();
      }
    }

    function googleTranslateElementInit() {
      if (window.google?.translate) {
        new window.google.translate.TranslateElement({ pageLanguage: "es", autoDisplay: false }, "google_translate_element");
        const guardado = localStorage.getItem(KEY_IDIOMA);
        if (guardado && guardado !== "es") setTimeout(() => cambiarIdiomaApp(guardado, false), 400);
      }
    }

    function cargarGoogleTranslate() {
      if (document.getElementById("gt-script-vixi")) return;
      const s = document.createElement("script");
      s.id = "gt-script-vixi";
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.body.appendChild(s);
    }

    function convertirArsAMonedaPais(montoArs) {
      const cfg = PAISES_MONEDA_IDIOMA[paisActual] || PAISES_MONEDA_IDIOMA.AR;
      if (cfg.moneda === "ARS") return Math.round(montoArs);
      const val = (montoArs / 1000) * Number(cfg.tasaPorMilArs || 1);
      return val >= 100 ? Math.round(val) : Math.round(val * 100) / 100;
    }

    function formatearMonto(monto) {
      return Number(monto || 0).toLocaleString("es-AR", { maximumFractionDigits: 2 });
    }

    function tocarSonido(tipo = "aviso") {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        osc.type = tipo === "pedir" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(tipo === "pedir" ? 660 : 520, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(tipo === "pedir" ? 990 : 720, ctx.currentTime + 0.16);
        osc.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } catch (e) {}
    }

    async function detectarUbicacionAutomatica(forzarCentro = false) {
      const inpOrigen = document.getElementById("origen");
      if (!navigator.geolocation) return;
      navigator.geolocation.getCurrentPosition(async pos => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        let direccionTexto = lat + ", " + lng;
        try {
          const r = await fetch("https://nominatim.openstreetmap.org/reverse?format=json&lat=" + lat + "&lon=" + lng);
          const j = await r.json();
          if (j?.display_name) {
            const partes = j.display_name.split(",").map(s => s.trim()).filter(Boolean);
            direccionTexto = partes.slice(0, 3).join(", ");
            const ciudad = j.address?.city || j.address?.town || j.address?.state_district || "";
            const provincia = j.address?.state || "";
            const paisNom = j.address?.country || "";
            const armada = [ciudad, provincia, paisNom].filter(Boolean).join(", ");
            if (armada) zonaLocalActual = armada;
          }
        } catch (e) {}
        if (inpOrigen && (!inpOrigen.value.trim() || forzarCentro)) inpOrigen.value = direccionTexto;
        if ((forzarCentro || !origenMarker) && tipoServicioActual !== "ruta") {
          map.setView([lat, lng], 14);
          refrescarMapa();
        }
      }, () => {}, { enableHighAccuracy: true, timeout: 6000 });
    }

    function obtenerSuspension() {
      const faltas = Number(localStorage.getItem(KEY_FALTAS_RUTA) || 0);
      let susp = null;
      try { susp = JSON.parse(localStorage.getItem(KEY_SUSPENSION) || "null"); } catch (e) {}
      return { faltas, suspendido: Boolean(susp && susp.activo), motivo: susp?.motivo || "" };
    }

    function onCambiarMedioPagoPenalidad() {
      const medio = document.getElementById("medioPagoPenalidad")?.value || "transferencia";
      document.getElementById("boxDatosTransferencia").style.display = medio === "transferencia" ? "block" : "none";
      document.getElementById("boxDatosTarjeta").style.display = medio === "tarjeta" ? "block" : "none";
    }

    function actualizarUISuspension() {
      const est = obtenerSuspension();
      const banner = document.getElementById("bannerSuspensionPasajero");
      const mot = document.getElementById("motivoSuspensionPasajero");
      const codInfo = document.getElementById("codigoDesbloqueoAdminInfo");
      if (!banner || !mot) return;
      if (est.suspendido) {
        banner.style.display = "block";
        cargarCuentaCobroDesdeSupabase();
        mot.textContent = est.motivo || "Cuenta bloqueada por 3 inasistencias/cancelaciones en larga distancia. Para desbloquearla debés abonar $3.000 ARS.";
        const codGuardado = localStorage.getItem(KEY_COD_DESBLOQUEO);
        if (codInfo) {
          codInfo.textContent = codGuardado
            ? ("Código de desbloqueo generado: " + codGuardado + " (ingresalo abajo para liberar la cuenta)")
            : "Aboná los $3.000 ARS por transferencia o tarjeta e ingresá el código de desbloqueo.";
        }
        onCambiarMedioPagoPenalidad();
      } else {
        banner.style.display = "none";
      }
      refrescarMapa();
    }

    async function generarCodigoDesbloqueoAdmin() {
      const nuevoCod = String(Math.floor(100000 + Math.random() * 900000));
      localStorage.setItem(KEY_COD_DESBLOQUEO, nuevoCod);
      const inp = document.getElementById("inputCodigoDesbloqueo");
      if (inp) inp.value = nuevoCod;
      actualizarUISuspension();
      alert("Código de desbloqueo generado (penalidad $3.000 ARS): " + nuevoCod);
    }

    async function validarCodigoDesbloqueo() {
      const medio = document.getElementById("medioPagoPenalidad")?.value || "transferencia";
      if (medio === "tarjeta") {
        const nro = (document.getElementById("tarjetaNumeroSim")?.value || "").trim();
        if (!nro) return alert("Ingresá los datos de la tarjeta para abonar los $3.000 ARS.");
      }
      const ingresado = (document.getElementById("inputCodigoDesbloqueo")?.value || "").trim();
      const esperado = (localStorage.getItem(KEY_COD_DESBLOQUEO) || "").trim();
      if (!ingresado) return alert("Ingresá el código de desbloqueo.");
      if (esperado && ingresado !== esperado) {
        return alert("El código de desbloqueo no coincide.");
      }

      if (supabaseClient) {
        try {
          await supabaseClient
            .from("estado_cuentas_pasajero")
            .upsert({
              pasajero_ref: obtenerPasajeroRef(),
              ausencias_acumuladas: 0
            }, { onConflict: "pasajero_ref" });
        } catch (e) {}
      }

      localStorage.removeItem(KEY_SUSPENSION);
      localStorage.removeItem(KEY_COD_DESBLOQUEO);
      localStorage.setItem(KEY_FALTAS_RUTA, "0");
      document.getElementById("inputCodigoDesbloqueo").value = "";
      actualizarUISuspension();
      alert("Pago acreditado y código validado • Cuenta desbloqueada.");
    }

    function puedeOperar() {
      if (!exigirVerificacionPasajero()) return false;
      const est = obtenerSuspension();
      if (est.suspendido) {
        actualizarUISuspension();
        document.getElementById("bannerSuspensionPasajero")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        alert("Tu cuenta está bloqueada para pedir o reservar viajes hasta abonar los $3.000 ARS y validar el código de desbloqueo.");
        return false;
      }
      return true;
    }

    function selServicio(serv) {
      tipoServicioActual = serv;
      document.getElementById("btnServViaje")?.classList.toggle("active", serv === "viaje");
      document.getElementById("btnServCadeteria")?.classList.toggle("active", serv === "cadeteria");
      document.getElementById("btnServRuta")?.classList.toggle("active", serv === "ruta");

      const esRuta = serv === "ruta";
      document.getElementById("bloqueRutaOpciones").style.display = esRuta ? "block" : "none";
      document.getElementById("bloqueUrbanoCadeteria").style.display = esRuta ? "none" : "block";
      document.getElementById("btnAccionMapa").textContent = esRuta ? "Ver recorrido larga distancia en mapa" : "Calcular ruta y precio";

      if (serv !== "cadeteria") {
        document.getElementById("retornoCadeteriaBox").style.display = "none";
        document.getElementById("avisoDestinatarioAusenteBox").style.display = "none";
        document.getElementById("codigoEntregaBox").style.display = "none";
      }

      if (esRuta && (!viajeSolicitadoActivo || ultimaReservaActiva?.modalidad !== "larga_distancia")) {
        ocultarTarjetaEstadoPorCompleto();
      } else if (!esRuta && (!viajeSolicitadoActivo || ultimaReservaActiva?.modalidad === "larga_distancia")) {
        ocultarTarjetaEstadoPorCompleto();
      }

      refrescarMapa();

      if (esRuta) {
        document.getElementById("resumenBox").style.display = "none";
        renderizarViajesLargaDistancia(obtenerCatalogoViajesLargaDistancia());
      } else {
        if (cotizacion) cotizarViaje();
      }
    }

    function selVehiculo(veh) {
      vehiculoActual = veh;
      document.getElementById("btnAuto")?.classList.toggle("active", veh === "auto");
      document.getElementById("btnMoto")?.classList.toggle("active", veh === "moto");
      if (cotizacion) cotizarViaje();
    }

    function toggleNuevoDestino() {
      const box = document.getElementById("cajaNuevoDestino");
      if (box) box.style.display = box.style.display === "none" ? "block" : "none";
    }

    function renderDestinosExtra() {
      const ul = document.getElementById("listaDestinosExtra");
      if (!ul) return;
      ul.innerHTML = "";
      destinosExtra.forEach((d, idx) => {
        const li = document.createElement("li");
        li.style.marginBottom = "4px";
        li.textContent = "Siguiente parada #" + (idx + 2) + ": " + d + " ";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "✕";
        btn.className = "btn-mini";
        btn.style.padding = "2px 6px";
        btn.onclick = () => {
          destinosExtra.splice(idx, 1);
          renderDestinosExtra();
          cotizarViaje();
        };
        li.appendChild(btn);
        ul.appendChild(li);
      });
    }

    function confirmarNuevoDestino() {
      const inp = document.getElementById("inputNuevoDestino");
      const val = inp ? inp.value.trim() : "";
      if (!val) return alert("Escribí la siguiente parada.");
      destinosExtra.push(val);
      inp.value = "";
      renderDestinosExtra();
      document.getElementById("cajaNuevoDestino").style.display = "none";
      cotizarViaje();
    }

    let timerCot = null;
    function programarCalculoAutomatico() {
      if (tipoServicioActual === "ruta") return;
      clearTimeout(timerCot);
      timerCot = setTimeout(() => {
        const o = document.getElementById("origen")?.value.trim();
        const d = document.getElementById("destino")?.value.trim();
        if (o && d) cotizarViaje();
      }, 650);
    }

    function parseCoords(txt) {
      const m = String(txt || "").trim().match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
      return m ? { lat: Number(m[1]), lng: Number(m[2]) } : null;
    }

    function haversineKm(a, b) {
      const R = 6371;
      const dLat = ((b.lat - a.lat) * Math.PI) / 180;
      const dLng = ((b.lng - a.lng) * Math.PI) / 180;
      const x = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
      return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
    }

    function buscarPuntoLargaDistanciaConocido(texto) {
      const limpio = String(texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      if (!limpio) return null;
      for (const [clave, pt] of Object.entries(PUNTOS_LARGA_DISTANCIA)) {
        if (limpio.includes(clave)) return { lat: pt.lat, lng: pt.lng };
      }
      return null;
    }

    async function geocodificar(texto, referenciaPunto = null, esLargaDistancia = false) {
      const c = parseCoords(texto);
      if (c) return c;
      if (esLargaDistancia) {
        const conocido = buscarPuntoLargaDistanciaConocido(texto);
        if (conocido) return conocido;
      }
      const cfg = PAISES_MONEDA_IDIOMA[paisActual] || PAISES_MONEDA_IDIOMA.AR;
      const centroRef = referenciaPunto || (origenMarker ? origenMarker.getLatLng() : { lat: cfg.centro[0], lng: cfg.centro[1] });
      const consulta = encodeURIComponent(texto + (esLargaDistancia ? ", Argentina" : ", " + zonaLocalActual));

      try {
        let url = "https://nominatim.openstreetmap.org/search?format=json&limit=5&q=" + consulta;
        if (!esLargaDistancia && paisActual === "AR" && cfg.viewbox) {
          url += "&viewbox=" + encodeURIComponent(cfg.viewbox) + "&bounded=0";
        }
        const resp = await fetch(url);
        const data = await resp.json();
        if (Array.isArray(data) && data.length > 0) {
          if (esLargaDistancia) {
            return { lat: Number(data[0].lat), lng: Number(data[0].lon) };
          }
          let elegido = data[0];
          let mejorDist = Infinity;
          for (const item of data) {
            const pt = { lat: Number(item.lat), lng: Number(item.lon) };
            const dist = haversineKm(centroRef, pt);
            if (dist < mejorDist) {
              mejorDist = dist;
              elegido = item;
            }
          }
          return { lat: Number(elegido.lat), lng: Number(elegido.lon) };
        }
      } catch (e) {}
      return null;
    }

    async function calcularRutaOsrm(puntos) {
      if (!Array.isArray(puntos) || puntos.length < 2) return { km: 0, coords: [] };
      try {
        const str = puntos.map(p => p.lng + "," + p.lat).join(";");
        const resp = await fetch("https://router.project-osrm.org/route/v1/driving/" + str + "?overview=full&geometries=geojson");
        const data = await resp.json();
        if (data?.routes?.[0]) {
          return {
            km: Math.round((data.routes[0].distance / 1000) * 10) / 10,
            coords: (data.routes[0].geometry?.coordinates || []).map(c => [c[1], c[0]])
          };
        }
      } catch (e) {}
      let km = 0;
      for (let i = 1; i < puntos.length; i++) km += haversineKm(puntos[i - 1], puntos[i]);
      return { km: Math.round(km * 10) / 10, coords: puntos.map(p => [p.lat, p.lng]) };
    }

    function limpiarMapa() {
      if (radarTimer) { clearInterval(radarTimer); radarTimer = null; }
      if (radarCirculo) { try { map.removeLayer(radarCirculo); } catch (e) {} radarCirculo = null; }
      if (rutaPolyline) { map.removeLayer(rutaPolyline); rutaPolyline = null; }
      if (rutaAcercamientoPolyline) { map.removeLayer(rutaAcercamientoPolyline); rutaAcercamientoPolyline = null; }
      if (origenMarker) { map.removeLayer(origenMarker); origenMarker = null; }
      if (destinoMarker) { map.removeLayer(destinoMarker); destinoMarker = null; }
      if (marcadorVehiculo) { map.removeLayer(marcadorVehiculo); marcadorVehiculo = null; }
      paradaMarkers.forEach(m => { try { map.removeLayer(m); } catch (e) {} });
      paradaMarkers = [];
    }

    function iniciarRadarBusqueda(centroRadar) {
      if (!centroRadar || !viajeSolicitadoActivo || tipoServicioActual === "ruta") return;
      if (radarCirculo) { try { map.removeLayer(radarCirculo); } catch (e) {} }
      if (radarTimer) { clearInterval(radarTimer); }
      let radio = 250;
      radarCirculo = L.circle([centroRadar.lat, centroRadar.lng], {
        radius: radio,
        color: "#2563EB",
        weight: 2,
        fillColor: "#38BDF8",
        fillOpacity: 0.22
      }).addTo(map);

      radarTimer = setInterval(() => {
        if (!viajeSolicitadoActivo || tipoServicioActual === "ruta") {
          clearInterval(radarTimer);
          radarTimer = null;
          if (radarCirculo) { try { map.removeLayer(radarCirculo); } catch (e) {} radarCirculo = null; }
          return;
        }
        radio += 350;
        if (radio > 2600) radio = 250;
        if (radarCirculo) radarCirculo.setRadius(radio);
      }, 220);
    }

    function dibujarMapaUrbanoCadeteria(pOrigen, secDestinos, coordsRuta, mostrarRadar = false) {
      limpiarMapa();
      const allPts = [pOrigen, ...secDestinos.map(s => s.punto)].filter(Boolean);
      if (allPts.length < 2) return;

      origenMarker = L.circleMarker([pOrigen.lat, pOrigen.lng], {
        radius: 9, color: "#15803D", fillColor: "#22C55E", fillOpacity: 0.95
      }).addTo(map).bindPopup("Origen");

      secDestinos.forEach((nodo, i) => {
        const esFinal = i === secDestinos.length - 1;
        if (esFinal) {
          destinoMarker = L.circleMarker([nodo.punto.lat, nodo.punto.lng], {
            radius: 9, color: "#B91C1C", fillColor: "#EF4444", fillOpacity: 0.95
          }).addTo(map).bindPopup("Destino: " + nodo.texto);
        } else {
          const m = L.circleMarker([nodo.punto.lat, nodo.punto.lng], {
            radius: 8, color: "#1D4ED8", fillColor: "#38BDF8", fillOpacity: 0.95
          }).addTo(map).bindPopup("Parada #" + (i + 1) + ": " + nodo.texto);
          paradaMarkers.push(m);
        }
      });

      const linea = (Array.isArray(coordsRuta) && coordsRuta.length > 1)
        ? coordsRuta
        : allPts.map(p => [p.lat, p.lng]);

      rutaPolyline = L.polyline(linea, { color: "#101242", weight: 4 }).addTo(map);
      map.fitBounds(L.latLngBounds(allPts.map(p => [p.lat, p.lng])), { padding: [24, 24] });

      const icono = tipoServicioActual === "cadeteria" ? "📦" : (vehiculoActual === "moto" ? "🛵" : "🚗");
      marcadorVehiculo = L.marker([pOrigen.lat, pOrigen.lng], {
        icon: L.divIcon({
          className: "",
          html: "<div style='font-size:26px;line-height:1;filter:drop-shadow(0 2px 5px rgba(0,0,0,0.45));'>" + icono + "</div>",
          iconSize: [30, 30],
          iconAnchor: [15, 15]
        })
      }).addTo(map).bindPopup(tipoServicioActual === "cadeteria" ? "Cadete" : "Unidad");

      refrescarMapa();
      if (mostrarRadar && viajeSolicitadoActivo) iniciarRadarBusqueda(pOrigen);
    }

    function actualizarSeguimientoChoferEnMapa(pedido) {
      if (!pedido || !viajeSolicitadoActivo) return;
      if (radarTimer) { clearInterval(radarTimer); radarTimer = null; }
      if (radarCirculo) { try { map.removeLayer(radarCirculo); } catch (e) {} radarCirculo = null; }

      const cfg = PAISES_MONEDA_IDIOMA[paisActual] || PAISES_MONEDA_IDIOMA.AR;
      const pOrig = Array.isArray(pedido.coords_origen) && pedido.coords_origen.length === 2
        ? { lat: Number(pedido.coords_origen[0]), lng: Number(pedido.coords_origen[1]) }
        : (cotizacion?.pOrig || { lat: cfg.centro[0], lng: cfg.centro[1] });

      const pDest = Array.isArray(pedido.coords_destino) && pedido.coords_destino.length === 2
        ? { lat: Number(pedido.coords_destino[0]), lng: Number(pedido.coords_destino[1]) }
        : (cotizacion?.sec?.[cotizacion.sec.length - 1]?.punto || { lat: pOrig.lat + 0.012, lng: pOrig.lng + 0.012 });

      const coordsChofer = Array.isArray(pedido.coords_chofer) && pedido.coords_chofer.length === 2
        ? { lat: Number(pedido.coords_chofer[0]), lng: Number(pedido.coords_chofer[1]) }
        : (["en_curso", "iniciado", "siguiente_parada", "en_viaje"].includes(String(pedido.estado || "").toLowerCase())
            ? { lat: (pOrig.lat + pDest.lat) / 2, lng: (pOrig.lng + pDest.lng) / 2 }
            : { lat: pOrig.lat + 0.004, lng: pOrig.lng + 0.004 });

      const esCad = pedido.modalidad === "cadeteria" || pedido.tipo === "cadeteria";
      const icono = esCad ? "📦" : (pedido.vehiculo === "moto" ? "🛵" : "🚗");

      if (!origenMarker) {
        origenMarker = L.circleMarker([pOrig.lat, pOrig.lng], {
          radius: 9, color: "#15803D", fillColor: "#22C55E", fillOpacity: 0.95
        }).addTo(map).bindPopup("Origen");
      }
      if (!destinoMarker && (pDest.lat !== pOrig.lat || pDest.lng !== pOrig.lng)) {
        destinoMarker = L.circleMarker([pDest.lat, pDest.lng], {
          radius: 9, color: "#B91C1C", fillColor: "#EF4444", fillOpacity: 0.95
        }).addTo(map).bindPopup("Destino");
      }

      if (marcadorVehiculo) {
        marcadorVehiculo.setLatLng([coordsChofer.lat, coordsChofer.lng]);
      } else {
        marcadorVehiculo = L.marker([coordsChofer.lat, coordsChofer.lng], {
          icon: L.divIcon({
            className: "",
            html: "<div style='font-size:28px;line-height:1;filter:drop-shadow(0 2px 5px rgba(0,0,0,0.45));'>" + icono + "</div>",
            iconSize: [32, 32],
            iconAnchor: [16, 16]
          })
        }).addTo(map);
      }

      if (rutaAcercamientoPolyline) {
        try { map.removeLayer(rutaAcercamientoPolyline); } catch (e) {}
        rutaAcercamientoPolyline = null;
      }

      const estNorm = String(pedido.estado || "").toLowerCase();
      if (["aceptado", "en_camino", "tomado", "asignado"].includes(estNorm)) {
        rutaAcercamientoPolyline = L.polyline([[coordsChofer.lat, coordsChofer.lng], [pOrig.lat, pOrig.lng]], {
          color: "#16A34A", weight: 4, dashArray: "7, 7"
        }).addTo(map);
        marcadorVehiculo.bindPopup("Unidad en camino a buscarte");
        map.fitBounds(L.latLngBounds([[coordsChofer.lat, coordsChofer.lng], [pOrig.lat, pOrig.lng], [pDest.lat, pDest.lng]]), { padding: [26, 26] });
      } else if (["en_curso", "iniciado", "siguiente_parada", "en_viaje", "retorno_remitente", "volviendo_remitente", "retorno"].includes(estNorm)) {
        if (!rutaPolyline) {
          rutaPolyline = L.polyline([[pOrig.lat, pOrig.lng], [pDest.lat, pDest.lng]], { color: "#2563EB", weight: 5 }).addTo(map);
        } else {
          rutaPolyline.setStyle({ color: "#2563EB", weight: 5 });
        }
        marcadorVehiculo.bindPopup("Viaje en curso");
        map.fitBounds(L.latLngBounds([[pOrig.lat, pOrig.lng], [coordsChofer.lat, coordsChofer.lng], [pDest.lat, pDest.lng]]), { padding: [26, 26] });
      }
      refrescarMapa();
    }

    async function dibujarMapaLargaDistancia(coordsOrig = null, coordsDest = null, origTxt = null, destTxt = null) {
      limpiarMapa();
      const oTexto = (origTxt || document.getElementById("rutaFiltroOrigen")?.value || "").trim() || "Brígido Terán 250";
      const dTexto = (destTxt || document.getElementById("rutaFiltroDestino")?.value || "").trim() || "Termas de Río Hondo (Ruta 9)";
      const p1 = coordsOrig || await geocodificar(oTexto, null, true) || PUNTOS_LARGA_DISTANCIA["brigido teran 250"];
      const p2 = coordsDest || await geocodificar(dTexto, p1, true) || PUNTOS_LARGA_DISTANCIA["termas"];
      const tramo = await calcularRutaOsrm([p1, p2]);

      origenMarker = L.circleMarker([p1.lat, p1.lng], {
        radius: 9, color: "#15803D", fillColor: "#22C55E", fillOpacity: 0.95
      }).addTo(map).bindPopup("Salida larga distancia: " + oTexto);

      destinoMarker = L.circleMarker([p2.lat, p2.lng], {
        radius: 9, color: "#B91C1C", fillColor: "#EF4444", fillOpacity: 0.95
      }).addTo(map).bindPopup("Destino larga distancia: " + dTexto);

      const linea = (Array.isArray(tramo.coords) && tramo.coords.length > 1) ? tramo.coords : [[p1.lat, p1.lng], [p2.lat, p2.lng]];
      rutaPolyline = L.polyline(linea, { color: "#101242", weight: 4 }).addTo(map);
      map.fitBounds(L.latLngBounds([[p1.lat, p1.lng], [p2.lat, p2.lng]]), { padding: [26, 26] });
      refrescarMapa();
    }

    function accionPrincipalMapa() {
      if (tipoServicioActual === "ruta") {
        dibujarMapaLargaDistancia();
      } else {
        cotizarViaje();
      }
    }

    async function cotizarViaje() {
      if (tipoServicioActual === "ruta") return;
      const orig = (document.getElementById("origen")?.value || "").trim();
      const dest = (document.getElementById("destino")?.value || "").trim();
      if (!orig || !dest) return alert("Completá de dónde salís y a dónde va.");

      const pOrig = await geocodificar(orig, null, false);
      const pDest1 = await geocodificar(dest, pOrig, false);
      const sec = [];
      if (pDest1) sec.push({ texto: dest, punto: pDest1 });
      for (const extra of destinosExtra) {
        const refPrev = sec.length > 0 ? sec[sec.length - 1].punto : pOrig;
        const pe = await geocodificar(extra, refPrev, false);
        if (pe) sec.push({ texto: extra, punto: pe });
      }

      let km = 3.2;
      let coords = [];
      if (pOrig && sec.length > 0) {
        const r = await calcularRutaOsrm([pOrig, ...sec.map(s => s.punto)]);
        km = r.km || 3.2;
        coords = r.coords;
        dibujarMapaUrbanoCadeteria(pOrig, sec, coords, false);
      }

      const precioArs = Math.round(BAJADA_BANDERA_ARS + km * PRECIO_POR_KM_ARS);
      const precioLocal = convertirArsAMonedaPais(precioArs);
      cotizacion = { km, precioArs, precioLocal, pOrig, sec, coords };

      document.getElementById("lblKm").textContent = km;
      const lblParadas = document.getElementById("lblProximosDestinosResumen");
      if (sec.length > 1) {
        lblParadas.textContent = "Recorrido: " + orig + " → " + sec.map((s, i) => (i + 1) + "° " + s.texto).join(" → ");
        lblParadas.style.display = "block";
      } else {
        lblParadas.style.display = "none";
      }
      actualizarEtiquetasPaisMoneda();
      document.getElementById("lblTotal").textContent = formatearMonto(precioLocal);
      document.getElementById("resumenBox").style.display = "block";
    }

    function guardarPedidosVivosLocal(lista) {
      try {
        localStorage.setItem(KEY_PEDIDOS_VIVOS, JSON.stringify(lista));
      } catch (e) {}
    }

    function leerPedidosVivosLocal() {
      try {
        const arr = JSON.parse(localStorage.getItem(KEY_PEDIDOS_VIVOS) || "[]");
        return Array.isArray(arr) ? arr : [];
      } catch (e) {
        return [];
      }
    }

    function extraerCodigoPedido(obj) {
      if (!obj) return "";
      const raw = obj.codigo_inicio ?? obj.codigo ?? obj.codigo_entrega ?? obj.codigo_viaje ?? obj.pin ?? "";
      return String(raw).trim();
    }

    async function pedirViaje() {
      if (!puedeOperar()) return;
      if (!cotizacion && tipoServicioActual !== "ruta") await cotizarViaje();
      tocarSonido("pedir");

      const perfilPasajero = obtenerPerfilPasajero();
      viajeSolicitadoActivo = true;

      document.getElementById("calificacionFinalBox").style.display = "none";
      document.getElementById("choferAsignadoBox").style.display = "none";
      document.getElementById("infoEstacionamientoVehiculo").style.display = "none";
      document.getElementById("avisoDestinatarioAusenteBox").style.display = "none";
      document.getElementById("retornoCadeteriaBox").style.display = "none";
      document.getElementById("indicadorPulsoEstado").style.display = "inline-block";
      codigoRetornoActivo = null;
      ultimoEstadoSincronizado = "buscando";
      ultimaParadaSincronizada = -1;

      if (cotizacion?.pOrig && cotizacion?.sec?.length) {
        dibujarMapaUrbanoCadeteria(cotizacion.pOrig, cotizacion.sec, cotizacion.coords, true);
      }

      const cod = String(Math.floor(1000 + Math.random() * 9000));
      const esCadeteria = tipoServicioActual === "cadeteria";
      const pedidoId = (esCadeteria ? "CAD-" : "URB-") + Date.now();
      const origTxt = (document.getElementById("origen")?.value || "").trim() || "Origen actual";
      const paradasLista = cotizacion?.sec?.length
        ? cotizacion.sec.map(s => s.texto)
        : [((document.getElementById("destino")?.value || "").trim() || "Destino")];
      const ultSec = cotizacion?.sec?.length ? cotizacion.sec[cotizacion.sec.length - 1] : null;
      const montoArsFinal = cotizacion ? cotizacion.precioArs : 2500;

      const payloadPedido = {
        id: pedidoId,
        tipo: esCadeteria ? "cadeteria" : "urbano",
        modalidad: esCadeteria ? "cadeteria" : "urbano",
        servicio: esCadeteria ? "cadeteria" : "viaje",
        vehiculo: vehiculoActual,
        zona: zonaLocalActual,
        origen: origTxt,
        destino: paradasLista[0] || "Destino",
        paradas: paradasLista,
        parada_actual: 0,
        coords_origen: cotizacion?.pOrig ? [cotizacion.pOrig.lat, cotizacion.pOrig.lng] : null,
        coords_destino: ultSec?.punto ? [ultSec.punto.lat, ultSec.punto.lng] : null,
        codigo: cod,
        codigo_inicio: cod,
        codigo_entrega: cod,
        monto_ars: montoArsFinal,
        precio_ars: montoArsFinal,
        pasajero_ref: obtenerPasajeroRef(),
        pasajero_nombre: perfilPasajero?.nombre || "",
        pasajero_dni: perfilPasajero?.dni || "",
        pasajero_foto: perfilPasajero?.fotoPerfil || "",
        pasajero_verificado: Boolean(perfilPasajero?.verificado),
        pasajero: {
          nombre: perfilPasajero?.nombre || "",
          dni: perfilPasajero?.dni || "",
          foto_perfil: perfilPasajero?.fotoPerfil || "",
          verificado: Boolean(perfilPasajero?.verificado)
        },
        pasajero_calif: obtenerCalificacionesPasajero(),
        destinatario_ausente: false,
        retorno_confirmado: false,
        estado: "buscando",
        created_at: new Date().toISOString()
      };

      ultimaReservaActiva = { id: pedidoId, codigo: cod, modalidad: payloadPedido.modalidad };

      const actuales = leerPedidosVivosLocal();
      actuales.unshift(payloadPedido);
      guardarPedidosVivosLocal(actuales);

      if (supabaseClient) {
        try {
          await supabaseClient.from("pedidos_viaje_vixi").upsert(payloadPedido, { onConflict: "id" });
        } catch (e) {}
      }

      const estadoCard = document.getElementById("estadoCard");
      estadoCard.style.display = "block";
      document.getElementById("accionesCancelacionBox").style.display = "flex";
      const rolBuscado = esCadeteria ? "cadete" : "conductor";
      document.getElementById("tituloEstado").textContent = "Buscando " + rolBuscado + " cercano a tu lugar...";
      document.getElementById("subEstado").textContent = "Ampliando radar de búsqueda en " + zonaLocalActual + ".";
      const cfg = PAISES_MONEDA_IDIOMA[paisActual] || PAISES_MONEDA_IDIOMA.AR;
      document.getElementById("infoRecorridoVivo").textContent = "Monto a abonar: " + cfg.simbolo + document.getElementById("lblTotal").textContent + " " + cfg.moneda;

      document.getElementById("codigoViajeInicioValor").textContent = cod;
      document.getElementById("codigoViajeInicioBox").style.display = esCadeteria ? "none" : "block";
      document.getElementById("codigoEntregaBox").style.display = "none";
      document.getElementById("codigoBoletoCompartidoBox").style.display = "none";

      if (esCadeteria) {
        document.getElementById("codigoEntregaValor").textContent = cod;
        document.getElementById("codigoEntregaBox").style.display = "block";
      }

      estadoCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function limpiarDatosChoferEnPantalla() {
      document.getElementById("choferAsignadoBox").style.display = "none";
      document.getElementById("nombreChoferAsignado").textContent = "";
      document.getElementById("vehiculoChoferDesc").textContent = "";
      document.getElementById("reputacionChoferDeditos").textContent = "";
      document.getElementById("fotoPerfilChoferImg").src = "./logopasajero.jpeg";
      document.getElementById("fotoFrenteAutoImg").src = "./logopasajero.jpeg";
    }

    function tieneChoferAsignado(pedido) {
      if (!pedido) return false;
      const c = pedido.chofer_asignado;
      return Boolean(
        (c && (c.nombre || c.id || c.chofer_id)) ||
        pedido.chofer_nombre ||
        pedido.chofer_id ||
        pedido.conductor_nombre ||
        pedido.conductor_id
      );
    }

    function mostrarDatosChoferActivo(pedido) {
      const box = document.getElementById("choferAsignadoBox");
      if (!box || !pedido || !tieneChoferAsignado(pedido)) return;
      const chofer = pedido.chofer_asignado || {};
      const nombre = chofer.nombre || pedido.chofer_nombre || pedido.conductor_nombre || "Conductor VIXI";
      const vehiculoTxt = chofer.vehiculo || pedido.chofer_vehiculo || (pedido.vehiculo === "moto" ? "Moto habilitada" : "Auto habilitado");
      const arriba = Number(chofer.deditos_arriba ?? pedido.chofer_deditos_arriba ?? 0);
      const abajo = Number(chofer.deditos_abajo ?? pedido.chofer_deditos_abajo ?? 0);

      if (chofer.foto_perfil || pedido.chofer_foto) {
        document.getElementById("fotoPerfilChoferImg").src = chofer.foto_perfil || pedido.chofer_foto;
      }
      if (chofer.foto_auto || pedido.vehiculo_foto) {
        document.getElementById("fotoFrenteAutoImg").src = chofer.foto_auto || pedido.vehiculo_foto;
      }

      document.getElementById("nombreChoferAsignado").textContent = nombre;
      document.getElementById("vehiculoChoferDesc").textContent = vehiculoTxt;
      document.getElementById("reputacionChoferDeditos").textContent = "👍 " + arriba + " • 👎 " + abajo;
      box.style.display = "block";
    }

    function aplicarEstadoPedidoEnPasajero(actual) {
      if (!actual || !viajeSolicitadoActivo) {
        ocultarTarjetaEstadoPorCompleto();
        return;
      }
      if (actual.modalidad === "larga_distancia" || actual.tipo === "larga_distancia") return;
      if (tipoServicioActual === "ruta") return;

      const estadoNorm = String(actual.estado || "").toLowerCase();
      if (["cancelado", "rechazado", "anulado"].includes(estadoNorm)) {
        viajeSolicitadoActivo = false;
        ultimaReservaActiva = null;
        ocultarTarjetaEstadoPorCompleto();
        return;
      }

      const esCad = actual.modalidad === "cadeteria" || actual.tipo === "cadeteria";
      const codPreservado = extraerCodigoPedido(actual) || (ultimaReservaActiva?.codigo ? String(ultimaReservaActiva.codigo).trim() : "");

      if (actual.id || codPreservado) {
        ultimaReservaActiva = {
          ...(ultimaReservaActiva || {}),
          id: actual.id || ultimaReservaActiva?.id || "",
          codigo: codPreservado,
          modalidad: actual.modalidad || actual.tipo || (esCad ? "cadeteria" : "urbano")
        };
      }

      if (codPreservado) {
        if (esCad) {
          document.getElementById("codigoEntregaValor").textContent = codPreservado;
        } else {
          document.getElementById("codigoViajeInicioValor").textContent = codPreservado;
        }
      }

      const codigoValidado = Boolean(
        actual.codigo_validado ||
        actual.codigo_verificado ||
        actual.validado_por_chofer ||
        actual.iniciado_con_codigo
      );
      const asignado = tieneChoferAsignado(actual) || codigoValidado || [
        "aceptado", "en_camino", "tomado", "asignado",
        "en_curso", "iniciado", "siguiente_parada", "en_viaje",
        "retorno_remitente", "volviendo_remitente", "retorno",
        "finalizado", "completado", "cobrado"
      ].includes(estadoNorm);

      if (!asignado || estadoNorm === "buscando" || estadoNorm === "pendiente") {
        limpiarDatosChoferEnPantalla();
        if (codPreservado) {
          document.getElementById("codigoViajeInicioBox").style.display = esCad ? "none" : "block";
          document.getElementById("codigoEntregaBox").style.display = esCad ? "block" : "none";
        }
        if (ultimoEstadoSincronizado !== "buscando") {
          ultimoEstadoSincronizado = "buscando";
          document.getElementById("estadoCard").style.display = "block";
          document.getElementById("indicadorPulsoEstado").style.display = "inline-block";
          document.getElementById("tituloEstado").textContent = "Buscando " + (esCad ? "cadete" : "conductor") + " cercano a tu lugar...";
          document.getElementById("subEstado").textContent = "Ampliando radar de búsqueda en " + (actual.zona || zonaLocalActual) + ".";
        }
        return;
      }

      if (["aceptado", "en_camino", "tomado", "asignado"].includes(estadoNorm) && !codigoValidado) {
        document.getElementById("estadoCard").style.display = "block";
        document.getElementById("indicadorPulsoEstado").style.display = "none";
        mostrarDatosChoferActivo(actual);
        actualizarSeguimientoChoferEnMapa(actual);
        if (codPreservado) {
          document.getElementById("codigoViajeInicioBox").style.display = esCad ? "none" : "block";
          document.getElementById("codigoEntregaBox").style.display = esCad ? "block" : "none";
        }
        if (ultimoEstadoSincronizado !== "aceptado") {
          ultimoEstadoSincronizado = "aceptado";
          tocarSonido("aviso");
          document.getElementById("tituloEstado").textContent = esCad
            ? "Cadete asignado • En camino a retirar el envío"
            : "Viaje tomado • Tu chofer está yendo a buscarte";
          document.getElementById("subEstado").textContent = esCad
            ? "Entregale el código al cadete para iniciar el traslado."
            : "Entregale el código cuando subas a la unidad para iniciar el viaje.";
        }
      } else if (["en_curso", "iniciado", "siguiente_parada", "en_viaje"].includes(estadoNorm) || codigoValidado) {
        document.getElementById("estadoCard").style.display = "block";
        document.getElementById("indicadorPulsoEstado").style.display = "none";
        mostrarDatosChoferActivo(actual);
        actualizarSeguimientoChoferEnMapa(actual);

        document.getElementById("codigoViajeInicioBox").style.display = "none";
        document.getElementById("codigoEntregaBox").style.display = "none";
        document.getElementById("accionesCancelacionBox").style.display = "none";

        const paradas = Array.isArray(actual.paradas) && actual.paradas.length > 0
          ? actual.paradas
          : [actual.destino || "Destino"];
        const idxParada = Math.max(0, Number(actual.parada_actual ?? actual.indice_parada ?? 0));
        const destinoActualTxt = paradas[idxParada] || paradas[paradas.length - 1] || "Destino";

        if (ultimoEstadoSincronizado !== "en_curso" || ultimaParadaSincronizada !== idxParada) {
          ultimoEstadoSincronizado = "en_curso";
          ultimaParadaSincronizada = idxParada;
          tocarSonido("aviso");
          document.getElementById("tituloEstado").textContent = esCad
            ? "Código validado • Envío en camino a destino"
            : (paradas.length > 1
                ? ("Código validado • Viaje en curso • Destino #" + (idxParada + 1) + ": " + destinoActualTxt)
                : "Código validado • Viaje en curso hacia tu destino");
          document.getElementById("subEstado").textContent = "El chofer ya cargó tu código y el viaje está activo hasta " + destinoActualTxt + ".";
        }

        const noEncontro = Boolean(
          actual.destinatario_ausente ||
          actual.no_encontre_nadie ||
          actual.ausente_destino ||
          estadoNorm === "no_encontrado" ||
          estadoNorm === "destinatario_ausente"
        );
        if (esCad && noEncontro && !actual.retorno_confirmado) {
          document.getElementById("avisoDestinatarioAusenteBox").style.display = "block";
        } else {
          document.getElementById("avisoDestinatarioAusenteBox").style.display = "none";
        }
      } else if (esCad && ["retorno_remitente", "volviendo_remitente", "retorno"].includes(estadoNorm)) {
        document.getElementById("estadoCard").style.display = "block";
        document.getElementById("indicadorPulsoEstado").style.display = "none";
        mostrarDatosChoferActivo(actual);
        actualizarSeguimientoChoferEnMapa(actual);
        document.getElementById("codigoViajeInicioBox").style.display = "none";
        document.getElementById("codigoEntregaBox").style.display = "none";
        document.getElementById("avisoDestinatarioAusenteBox").style.display = "none";
        document.getElementById("retornoCadeteriaBox").style.display = "none";
        document.getElementById("accionesCancelacionBox").style.display = "none";
        document.getElementById("tituloEstado").textContent = "↩️ Retorno al remitente en curso";
        document.getElementById("subEstado").textContent = "El cadete está regresando al remitente para devolver el paquete.";
      } else if (["finalizado", "completado", "cobrado"].includes(estadoNorm)) {
        viajeSolicitadoActivo = false;
        limpiarMapa();
        limpiarDatosChoferEnPantalla();
        document.getElementById("codigoViajeInicioBox").style.display = "none";
        document.getElementById("codigoEntregaBox").style.display = "none";
        document.getElementById("estadoCard").style.display = "none";
        document.getElementById("avisoDestinatarioAusenteBox").style.display = "none";
        document.getElementById("retornoCadeteriaBox").style.display = "none";
        document.getElementById("resumenBox").style.display = "none";
        document.getElementById("calificacionFinalBox").style.display = "block";
        document.getElementById("calificacionFinalBox").scrollIntoView({ behavior: "smooth", block: "nearest" });
        ultimaReservaActiva = null;
        ultimoEstadoSincronizado = "";
        ultimaParadaSincronizada = -1;
      }
    }

    async function sincronizarEstadoDesdeChofer() {
      if (!viajeSolicitadoActivo || !ultimaReservaActiva?.id || tipoServicioActual === "ruta") {
        ocultarTarjetaEstadoPorCompleto();
        return;
      }

      const pedidosLocal = leerPedidosVivosLocal();
      const estadosActivos = [
        "buscando", "pendiente", "aceptado", "en_camino", "tomado", "asignado",
        "en_curso", "iniciado", "siguiente_parada", "en_viaje",
        "retorno_remitente", "volviendo_remitente", "retorno"
      ];

      const candidatoLocal = pedidosLocal.find(p =>
        p &&
        p.id === ultimaReservaActiva.id &&
        p.modalidad !== "larga_distancia" &&
        p.tipo !== "larga_distancia" &&
        estadosActivos.includes(String(p.estado || "").toLowerCase())
      ) || null;

      if (!candidatoLocal && !supabaseClient) {
        viajeSolicitadoActivo = false;
        ultimaReservaActiva = null;
        ocultarTarjetaEstadoPorCompleto();
        return;
      }

      if (candidatoLocal) {
        aplicarEstadoPedidoEnPasajero(candidatoLocal);
      }

      if (supabaseClient && ultimaReservaActiva?.id) {
        try {
          const { data } = await supabaseClient
            .from("pedidos_viaje_vixi")
            .select("*")
            .eq("id", ultimaReservaActiva.id)
            .maybeSingle();
          if (data) {
            const estRem = String(data.estado || "").toLowerCase();
            if (["cancelado", "rechazado", "anulado"].includes(estRem)) {
              viajeSolicitadoActivo = false;
              ultimaReservaActiva = null;
              ocultarTarjetaEstadoPorCompleto();
              return;
            }
            const codPrevio = extraerCodigoPedido(candidatoLocal) || extraerCodigoPedido(ultimaReservaActiva);
            const codRemoto = extraerCodigoPedido(data);
            const fusionado = {
              ...(candidatoLocal || {}),
              ...data,
              codigo: codRemoto || codPrevio,
              codigo_inicio: codRemoto || codPrevio,
              codigo_entrega: codRemoto || codPrevio
            };
            const actualizados = pedidosLocal.some(p => p.id === fusionado.id)
              ? pedidosLocal.map(p => p.id === fusionado.id ? fusionado : p)
              : [fusionado, ...pedidosLocal];
            guardarPedidosVivosLocal(actualizados);
            aplicarEstadoPedidoEnPasajero(fusionado);
          }
        } catch (e) {}
      }
    }

    if (supabaseClient) {
      try {
        supabaseClient
          .channel("vixi-pasajero-sync")
          .on("postgres_changes", { event: "*", schema: "public", table: "pedidos_viaje_vixi" }, payload => {
            if (payload?.new && viajeSolicitadoActivo && ultimaReservaActiva?.id && payload.new.id === ultimaReservaActiva.id) {
              aplicarEstadoPedidoEnPasajero(payload.new);
            }
          })
          .subscribe();
      } catch (e) {}
    }

    window.addEventListener("storage", e => {
      if (e.key === KEY_PEDIDOS_VIVOS && viajeSolicitadoActivo) {
        sincronizarEstadoDesdeChofer();
      } else if (e.key === KEY_VIAJES_LD_PUBLICADOS && tipoServicioActual === "ruta") {
        renderizarViajesLargaDistancia(obtenerCatalogoViajesLargaDistancia());
      }
    });
    setInterval(sincronizarEstadoDesdeChofer, 900);

    async function cancelarViaje() {
      const idActual = ultimaReservaActiva?.id || "";
      if (idActual && supabaseClient) {
        try {
          await supabaseClient.from("pedidos_viaje_vixi").update({ estado: "cancelado" }).eq("id", idActual);
        } catch (e) {}
      }
      if (idActual) {
        const lista = leerPedidosVivosLocal().filter(p => p && p.id !== idActual);
        guardarPedidosVivosLocal(lista);
      }
      viajeSolicitadoActivo = false;
      limpiarMapa();
      limpiarDatosChoferEnPantalla();
      ultimaReservaActiva = null;
      ultimoEstadoSincronizado = "";
      ultimaParadaSincronizada = -1;
      ocultarTarjetaEstadoPorCompleto();
      document.getElementById("retornoCadeteriaBox").style.display = "none";
      document.getElementById("avisoDestinatarioAusenteBox").style.display = "none";
    }

    function normalizarViajeChoferParaPasajero(v) {
      if (!v) return null;
      const capacidadTotal = Math.max(1, Number(v.asientosTotales || v.capacidad || v.asientos || 4));
      if (Array.isArray(v.tramos) && v.tramos.length > 0 && v.origenCoords) {
        return {
          ...v,
          asientosTotales: capacidadTotal,
          precioPrivadoCompletoArs: Number(v.precioPrivadoCompletoArs || v.precioPrivado4AsientosArs || Math.round(Number(v.precioAsientoCompletoArs || 10000) * capacidadTotal * 0.9))
        };
      }

      const puntos = [v.origen, ...(Array.isArray(v.intermedios) ? v.intermedios : []), v.destino].filter(Boolean);
      const tarifaBase = Number(v.tarifaAsientoArs || v.precioAsientoCompletoArs || 10000);
      const tramosGenerados = [];

      if (puntos.length >= 2) {
        for (let i = 0; i < puntos.length; i++) {
          for (let j = i + 1; j < puntos.length; j++) {
            const factor = (j - i) / Math.max(1, puntos.length - 1);
            const precioTramo = Math.max(3000, Math.round((tarifaBase * factor) / 500) * 500);
            const origPt = buscarPuntoLargaDistanciaConocido(puntos[i]) || PUNTOS_LARGA_DISTANCIA["brigido teran 250"];
            const destPt = buscarPuntoLargaDistanciaConocido(puntos[j]) || PUNTOS_LARGA_DISTANCIA["termas"];
            tramosGenerados.push({
              label: puntos[i] + " → " + puntos[j],
              origenTramo: puntos[i],
              destinoTramo: puntos[j],
              origenCoords: origPt,
              destinoCoords: destPt,
              idxSubida: i,
              idxBajada: j,
              precioAsientoArs: precioTramo,
              precioPrivadoArs: Math.round(precioTramo * capacidadTotal * 0.9)
            });
          }
        }
      }

      const pOrig = buscarPuntoLargaDistanciaConocido(v.origen) || PUNTOS_LARGA_DISTANCIA["brigido teran 250"];
      const pDest = buscarPuntoLargaDistanciaConocido(v.destino) || PUNTOS_LARGA_DISTANCIA["santiago del estero"];

      return {
        id: v.id || ("PUB-LD-" + Date.now()),
        publicadoPor: v.choferNombre ? ("Chofer: " + v.choferNombre + " • " + (v.vehiculo || "Unidad habilitada")) : "Viaje publicado • Unidad habilitada",
        origen: v.origen || "Brígido Terán 250",
        origenCoords: pOrig,
        destino: v.destino || "Santiago del Estero",
        destinoCoords: pDest,
        fecha: v.fecha || "2026-12-09",
        hora: v.hora || "14:00",
        asientosTotales: capacidadTotal,
        reservas: Array.isArray(v.reservas) ? v.reservas : [],
        precioAsientoCompletoArs: tarifaBase,
        precioPrivadoCompletoArs: Number(v.tarifaPrivadoArs || v.precioPrivadoCompletoArs || Math.round(tarifaBase * capacidadTotal * 0.9)),
        tramos: tramosGenerados
      };
    }

    function obtenerCatalogoViajesLargaDistancia() {
      try {
        const guardados = JSON.parse(localStorage.getItem(KEY_VIAJES_LD_PUBLICADOS) || "[]");
        if (Array.isArray(guardados) && guardados.length > 0) {
          return guardados.map(normalizarViajeChoferParaPasajero).filter(Boolean);
        }
      } catch (e) {}
      return VIAJES_PUBLICADOS_MUESTRA;
    }

    function calcularAsientosLibresEnTramo(viaje, idxSubida, idxBajada) {
      const total = Math.max(1, Number(viaje.asientosTotales || 4));
      const reservas = Array.isArray(viaje.reservas) ? viaje.reservas : [];
      let ocupados = 0;
      reservas.forEach(r => {
        if (r.estado === "cancelado") return;
        const rSub = Number(r.idxSubida ?? 0);
        const rBaj = Number(r.idxBajada ?? 99);
        if (idxSubida < rBaj && idxBajada > rSub) {
          ocupados += Number(r.asientos || 1);
        }
      });
      return Math.max(0, total - ocupados);
    }

    function renderizarViajesLargaDistancia(viajes) {
      const cont = document.getElementById("listaViajesRutaPublicados");
      if (!cont) return;
      const cfg = PAISES_MONEDA_IDIOMA[paisActual] || PAISES_MONEDA_IDIOMA.AR;
      const cantAsientos = obtenerCantidadAsientosLd();

      if (!Array.isArray(viajes) || viajes.length === 0) {
        cont.innerHTML =
          "<div class='viaje-pub-item'>" +
            "<strong>No hay viajes publicados con ese filtro.</strong><br>" +
            "<span style='color:#475569;'>Podés publicar tu pedido abajo para que lo tomen los choferes.</span>" +
          "</div>";
        return;
      }

      cont.innerHTML = viajes.map(v => {
        const totalUnidad = Math.max(1, Number(v.asientosTotales || 4));
        const compLocal = formatearMonto(convertirArsAMonedaPais(v.precioAsientoCompletoArs * cantAsientos));
        const precioPrivArs = Number(v.precioPrivadoCompletoArs || v.precioPrivado4AsientosArs || Math.round(v.precioAsientoCompletoArs * totalUnidad * 0.9));
        const privLocal = formatearMonto(convertirArsAMonedaPais(precioPrivArs));
        const libresCompleto = calcularAsientosLibresEnTramo(v, 0, 99);

        const tramosHtml = (v.tramos || []).map((t, idx) => {
          const libresTramo = calcularAsientosLibresEnTramo(v, Number(t.idxSubida ?? 0), Number(t.idxBajada ?? 1));
          const tLocal = formatearMonto(convertirArsAMonedaPais(t.precioAsientoArs * cantAsientos));
          const disabledAttr = libresTramo < cantAsientos ? " disabled style='opacity:0.5;cursor:not-allowed;'" : "";
          return (
            "<button type='button' class='tramo-pill'" + disabledAttr + " onclick=\"reservarLargaDistancia('" + v.id + "', " + idx + ", 'compartido')\">" +
              "🛣️ Tramo: " + t.label + " • " + cfg.simbolo + tLocal + " " + cfg.moneda + " (" + libresTramo + " disp.)" +
            "</button>"
          );
        }).join("");

        return (
          "<div class='viaje-pub-item'>" +
            "<strong>" + v.origen + " → " + v.destino + "</strong> • Fecha: <strong>" + v.fecha + "</strong> • Hora: <strong>" + v.hora + " hs</strong><br>" +
            "<span style='color:#475569;'>" + v.publicadoPor + " • Capacidad: <strong>" + totalUnidad + " as.</strong> • Libres: <strong>" + libresCompleto + "</strong></span><br>" +
            (tramosHtml ? ("<div style='margin-top:6px;'><span style='font-size:11px;font-weight:700;color:#1E3A8A;display:block;'>Elegí un tramo o el trayecto completo:</span>" + tramosHtml + "</div>") : "") +
            "<div style='display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;'>" +
              "<button type='button' class='btn-primary' style='flex:1; min-width:150px; padding:8px 10px; font-size:12px; margin-top:0;' onclick=\"reservarLargaDistancia('" + v.id + "', -1, 'compartido')\">Compartido (" + cantAsientos + " as.): " + cfg.simbolo + compLocal + " " + cfg.moneda + "</button>" +
              "<button type='button' class='btn-blue' style='flex:1; min-width:150px; padding:8px 10px; font-size:12px; margin-top:0;' onclick=\"reservarLargaDistancia('" + v.id + "', -1, 'privado')\">Privado (unidad " + totalUnidad + " as.): " + cfg.simbolo + privLocal + " " + cfg.moneda + "</button>" +
            "</div>" +
          "</div>"
        );
      }).join("");
    }

    async function buscarDisponibilidadLargaDistancia() {
      if (!puedeOperar()) return;
      const catalogo = obtenerCatalogoViajesLargaDistancia();
      const fOrig = (document.getElementById("rutaFiltroOrigen")?.value || "").trim().toLowerCase();
      const fDest = (document.getElementById("rutaFiltroDestino")?.value || "").trim().toLowerCase();
      const fFecha = (document.getElementById("rutaFiltroFecha")?.value || "").trim();
      const fHora = (document.getElementById("rutaFiltroHora")?.value || "").trim();

      const filtrados = catalogo.filter(v => {
        const okO = !fOrig || v.origen.toLowerCase().includes(fOrig) || (v.tramos || []).some(t => t.label.toLowerCase().includes(fOrig));
        const okD = !fDest || v.destino.toLowerCase().includes(fDest) || (v.tramos || []).some(t => t.label.toLowerCase().includes(fDest));
        const okF = !fFecha || v.fecha === fFecha;
        const okH = !fHora || v.hora === fHora;
        return okO && okD && okF && okH;
      });

      const lista = filtrados.length > 0 ? filtrados : catalogo;
      renderizarViajesLargaDistancia(lista);
      await dibujarMapaLargaDistancia(
        lista[0].origenCoords,
        lista[0].destinoCoords,
        document.getElementById("rutaFiltroOrigen")?.value || lista[0].origen,
        document.getElementById("rutaFiltroDestino")?.value || lista[0].destino
      );
      document.getElementById("panelResultadosLargaDistancia")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    async function reservarLargaDistancia(viajeId, tramoIdx = -1, modalidadReserva = "compartido") {
      if (!puedeOperar()) return;
      const perfilPasajero = obtenerPerfilPasajero();
      const catalogo = obtenerCatalogoViajesLargaDistancia();
      const viaje = catalogo.find(x => x.id === viajeId) || catalogo[0];
      const cfg = PAISES_MONEDA_IDIOMA[paisActual] || PAISES_MONEDA_IDIOMA.AR;
      const tramo = tramoIdx >= 0 && viaje.tramos?.[tramoIdx] ? viaje.tramos[tramoIdx] : null;
      const esPrivado = modalidadReserva === "privado";
      const totalUnidad = Math.max(1, Number(viaje.asientosTotales || 4));
      const asientosSel = obtenerCantidadAsientosLd();
      const cantAsientos = esPrivado ? totalUnidad : asientosSel;

      const idxSubida = tramo ? Number(tramo.idxSubida ?? 0) : 0;
      const idxBajada = tramo ? Number(tramo.idxBajada ?? 99) : 99;
      const libres = calcularAsientosLibresEnTramo(viaje, idxSubida, idxBajada);
      if (libres < cantAsientos) {
        return alert("No hay suficientes asientos disponibles en este tramo (disponibles: " + libres + ").");
      }

      const precioPrivCompletoArs = Number(viaje.precioPrivadoCompletoArs || viaje.precioPrivado4AsientosArs || Math.round(viaje.precioAsientoCompletoArs * totalUnidad * 0.9));
      const montoArs = tramo
        ? (esPrivado ? tramo.precioPrivadoArs : (tramo.precioAsientoArs * cantAsientos))
        : (esPrivado ? precioPrivCompletoArs : (viaje.precioAsientoCompletoArs * cantAsientos));

      const origNombre = tramo?.origenTramo || viaje.origen;
      const destNombre = tramo ? tramo.destinoTramo : viaje.destino;
      const origCoords = tramo?.origenCoords || viaje.origenCoords;
      const destCoords = tramo ? tramo.destinoCoords : viaje.destinoCoords;

      const descTramo = tramo
        ? (tramo.label + (esPrivado ? (" • Servicio privado (" + totalUnidad + " asientos)") : " • Viaje compartido (" + cantAsientos + " as.)"))
        : (viaje.origen + " → " + viaje.destino + (esPrivado ? (" • Servicio privado (" + totalUnidad + " asientos)") : " • Viaje compartido (" + cantAsientos + " as.)"));

      const montoLocal = formatearMonto(convertirArsAMonedaPais(montoArs));
      const cod = String(Math.floor(1000 + Math.random() * 9000));
      const identificadorPasajero = perfilPasajero?.nombre || ("Pasajero #" + obtenerPasajeroRef().slice(-4).toUpperCase());

      try {
        const publicados = JSON.parse(localStorage.getItem(KEY_VIAJES_LD_PUBLICADOS) || "[]");
        if (Array.isArray(publicados) && publicados.length > 0) {
          const idxPub = publicados.findIndex(p => p.id === viaje.id);
          const targetIdx = idxPub >= 0 ? idxPub : 0;
          publicados[targetIdx].reservas = Array.isArray(publicados[targetIdx].reservas) ? publicados[targetIdx].reservas : [];
          publicados[targetIdx].reservas.push({
            pasajero: identificadorPasajero,
            pasajero_dni: perfilPasajero?.dni || "",
            pasajero_foto: perfilPasajero?.fotoPerfil || "",
            boleto: cod,
            asientos: cantAsientos,
            tramo: descTramo,
            idxSubida,
            idxBajada,
            calificaciones: obtenerCalificacionesPasajero(),
            estado: "reservado"
          });
          localStorage.setItem(KEY_VIAJES_LD_PUBLICADOS, JSON.stringify(publicados));
        }
      } catch (e) {}

      viajeSolicitadoActivo = true;
      tocarSonido("pedir");
      await dibujarMapaLargaDistancia(origCoords, destCoords, origNombre, destNombre);
      renderizarViajesLargaDistancia(obtenerCatalogoViajesLargaDistancia());

      ultimaReservaActiva = {
        codigo: cod,
        modalidad: "larga_distancia",
        origen: origNombre,
        destino: destNombre,
        fecha: viaje.fecha,
        hora: viaje.hora,
        coordsSalida: origCoords,
        coordsDestino: destCoords,
        tarifa: cfg.simbolo + montoLocal + " " + cfg.moneda
      };

      const estadoCard = document.getElementById("estadoCard");
      estadoCard.style.display = "block";
      document.getElementById("indicadorPulsoEstado").style.display = "none";
      document.getElementById("accionesCancelacionBox").style.display = "flex";
      document.getElementById("tituloEstado").textContent = esPrivado
        ? ("Servicio privado reservado (" + totalUnidad + " asientos) • Larga distancia")
        : ("Reserva confirmada (" + cantAsientos + " asiento/s) • Larga distancia");
      document.getElementById("subEstado").textContent = "Fecha: " + viaje.fecha + " • Hora: " + viaje.hora + " hs • " + descTramo;
      document.getElementById("infoRecorridoVivo").textContent = "Tarifa fijada: " + cfg.simbolo + montoLocal + " " + cfg.moneda;
      document.getElementById("infoEstacionamientoVehiculo").style.display = "none";

      document.getElementById("choferAsignadoBox").style.display = "block";
      document.getElementById("nombreChoferAsignado").textContent = viaje.publicadoPor;
      document.getElementById("vehiculoChoferDesc").textContent = esPrivado ? ("Servicio privado (" + totalUnidad + " asientos)") : ("Viaje compartido (" + cantAsientos + " as.)");
      document.getElementById("reputacionChoferDeditos").textContent = "";
      document.getElementById("codigoBoletoValor").textContent = cod;
      document.getElementById("detalleBoletoRuta").textContent = descTramo + " • " + cfg.simbolo + montoLocal + " " + cfg.moneda;
      document.getElementById("codigoBoletoCompartidoBox").style.display = "block";
      document.getElementById("codigoViajeInicioBox").style.display = "none";
      document.getElementById("codigoEntregaBox").style.display = "none";
      document.getElementById("retornoCadeteriaBox").style.display = "none";
      document.getElementById("avisoDestinatarioAusenteBox").style.display = "none";
      estadoCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    async function enviarPedidoATodosLosChoferes() {
      if (!puedeOperar()) return;
      const perfilPasajero = obtenerPerfilPasajero();
      const dia = (document.getElementById("solicitudDia")?.value || document.getElementById("rutaFiltroFecha")?.value || "").trim();
      const hora = (document.getElementById("solicitudHora")?.value || document.getElementById("rutaFiltroHora")?.value || "").trim();
      const sale = (document.getElementById("solicitudLugarSale")?.value || document.getElementById("rutaFiltroOrigen")?.value || "").trim();
      const va = (document.getElementById("solicitudLugarVa")?.value || document.getElementById("rutaFiltroDestino")?.value || "").trim();
      const asientos = obtenerCantidadAsientosLd();
      if (!dia || !hora || !sale || !va) {
        return alert("Completá el día, la hora, de qué lugar salís y a qué lugar vas.");
      }

      try {
        const abiertos = JSON.parse(localStorage.getItem(KEY_PEDIDOS_ABIERTOS_LD) || "[]");
        abiertos.unshift({
          id: "SOL-LD-" + Date.now(),
          dia,
          hora,
          origen: sale,
          destino: va,
          asientos,
          pasajero_ref: obtenerPasajeroRef(),
          pasajero_nombre: perfilPasajero?.nombre || "",
          pasajero_dni: perfilPasajero?.dni || "",
          pasajero_foto: perfilPasajero?.fotoPerfil || "",
          created_at: new Date().toISOString()
        });
        localStorage.setItem(KEY_PEDIDOS_ABIERTOS_LD, JSON.stringify(abiertos));
      } catch (e) {}

      tocarSonido("pedir");
      await dibujarMapaLargaDistancia(null, null, sale, va);
      const texto = "Necesito viaje para el día " + dia + " a las " + hora + " hs (" + asientos + " asiento/s), de " + sale + " a " + va + ".";
      document.getElementById("estadoPedidoChoferes").textContent = "Enviado a todos los choferes: \"" + texto + "\"";
    }

    function activarRetornoCadeteria() {
      if (tipoServicioActual !== "cadeteria") return;
      const baseArs = cotizacion ? cotizacion.precioArs : 3500;
      const cfg = PAISES_MONEDA_IDIOMA[paisActual] || PAISES_MONEDA_IDIOMA.AR;
      codigoRetornoActivo = String(Math.floor(1000 + Math.random() * 9000));
      document.getElementById("retornoCadeteriaBox").style.display = "block";
      document.getElementById("codigoRetornoGeneradoTexto").textContent =
        "Código de retorno generado: " + codigoRetornoActivo + " (ingresalo abajo para ordenar la vuelta al remitente)";
      document.getElementById("detalleCostoIdaVuelta").textContent =
        "A abonar por ida y vuelta: " + cfg.simbolo + formatearMonto(convertirArsAMonedaPais(baseArs * 2)) + " " + cfg.moneda;
    }

    async function confirmarCodigoRetornoCliente() {
      if (tipoServicioActual !== "cadeteria") return;
      const ing = (document.getElementById("inputCodigoRetornoCliente")?.value || "").trim();
      if (!ing) return alert("Ingresá el código de retorno.");
      if (codigoRetornoActivo && ing !== codigoRetornoActivo) {
        return alert("El código de retorno no coincide con el generado (" + codigoRetornoActivo + ").");
      }

      if (ultimaReservaActiva?.id) {
        const lista = leerPedidosVivosLocal().map(p => {
          if (p.id === ultimaReservaActiva.id) {
            return {
              ...p,
              estado: "retorno_remitente",
              retorno_confirmado: true,
              codigo_retorno_pasajero: ing,
              monto_ars: Math.round(Number(p.monto_ars || 2500) * 2)
            };
          }
          return p;
        });
        guardarPedidosVivosLocal(lista);

        if (supabaseClient) {
          try {
            await supabaseClient
              .from("pedidos_viaje_vixi")
              .update({ estado: "retorno_remitente", retorno_confirmado: true })
              .eq("id", ultimaReservaActiva.id);
          } catch (e) {}
        }
      }

      document.getElementById("inputCodigoRetornoCliente").value = "";
      document.getElementById("avisoDestinatarioAusenteBox").style.display = "none";
      document.getElementById("retornoCadeteriaBox").style.display = "none";
      document.getElementById("codigoEntregaBox").style.display = "none";
      document.getElementById("tituloEstado").textContent = "↩️ Orden de retorno enviada al cadete";
      document.getElementById("subEstado").textContent = "El cadete recibió la orden de volver al remitente; al llegar solo finalizará el viaje.";
    }

    function rechazarPagoIdaVuelta() {
      if (tipoServicioActual !== "cadeteria") return;
      localStorage.setItem(KEY_SUSPENSION, JSON.stringify({
        activo: true,
        motivo: "Cuenta suspendida por no abonar el retorno (ida y vuelta) de cadetería. Hasta que no abone se suspende la cuenta."
      }));
      actualizarUISuspension();
      cancelarViaje();
      alert("Cuenta suspendida hasta regularizar el retorno de ida y vuelta.");
    }

    function guardarContactoConfianza() {
      localStorage.setItem("vixi_confianza_nombre", document.getElementById("contactoConfNombre")?.value || "");
      localStorage.setItem("vixi_confianza_tel", document.getElementById("contactoConfTel")?.value || "");
    }

    function compartirSeguirViaje() {
      const contactoNom = (document.getElementById("contactoConfNombre")?.value || "").trim();
      const contactoTel = (document.getElementById("contactoConfTel")?.value || "").trim().replace(/\D+/g, "");
      const res = ultimaReservaActiva;
      const detalleViaje = res && res.coordsSalida
        ? ("Viaje VIXI: " + res.origen + " → " + res.destino + " | Fecha/Hora: " + res.fecha + " " + res.hora + " | GPS Salida: " + res.coordsSalida.lat + "," + res.coordsSalida.lng + " | Destino: " + res.coordsDestino.lat + "," + res.coordsDestino.lng + " | " + window.location.href)
        : ("Seguir mi viaje en VIXI: " + window.location.href);

      const textoParaPersona = contactoNom ? ("Hola " + contactoNom + ", seguí mi viaje en VIXI: " + detalleViaje) : detalleViaje;

      if (contactoTel) {
        const waUrl = "https://wa.me/" + contactoTel + "?text=" + encodeURIComponent(textoParaPersona);
        window.open(waUrl, "_blank", "noopener");
        return;
      }

      if (navigator.share) {
        navigator.share({ title: "Seguir mi viaje • VIXI", text: textoParaPersona, url: window.location.href }).catch(() => {});
      } else {
        alert(textoParaPersona);
      }
    }

    function selDedoCalificacion(dedo) {
      dedoSeleccionado = dedo;
      document.getElementById("btnDedoArriba")?.classList.toggle("active", dedo === "arriba");
      document.getElementById("btnDedoAbajo")?.classList.toggle("active", dedo === "abajo");
    }

    function enviarCalificacionFinal() {
      const resena = (document.getElementById("resenaDedoPasajero")?.value || "").trim();
      if (dedoSeleccionado === "abajo" && !resena) return alert("Escribí una reseña para administración.");

      let raw = { arriba: 0, abajo: 0, resenas: [] };
      try { raw = JSON.parse(localStorage.getItem(KEY_DEDITOS_CHOFER) || '{"arriba":0,"abajo":0,"resenas":[]}'); } catch (e) {}
      if (dedoSeleccionado === "arriba") {
        raw.arriba = (raw.arriba || 0) + 1;
        if (resena) raw.resenas.push("[👍 Chofer] " + resena);
      } else {
        raw.abajo = (raw.abajo || 0) + 1;
        if (resena) raw.resenas.push("[👎 Chofer] " + resena);
      }
      localStorage.setItem(KEY_DEDITOS_CHOFER, JSON.stringify(raw));

      document.getElementById("resenaDedoPasajero").value = "";
      selDedoCalificacion("arriba");
      limpiarDatosChoferEnPantalla();
      document.getElementById("calificacionFinalBox").style.display = "none";

      if (dedoSeleccionado === "abajo" && raw.abajo >= LIMITE_PULGARES_ABAJO) {
        const asunto = encodeURIComponent("[VIXI] 20 pulgares abajo");
        const cuerpo = encodeURIComponent("Se alcanzaron 20 pulgares hacia abajo.");
        window.location.href = "mailto:" + CORREO_SOPORTE_VIXI + "?subject=" + asunto + "&body=" + cuerpo;
      }
    }

    function vixiEnviarMensaje() {
      const inp = document.getElementById("vixiChatInput");
      const box = document.getElementById("vixiChatMensajes");
      const canalVal = document.getElementById("vixiChatCanal")?.value || "chofer_cadete";
      const texto = inp ? inp.value.trim() : "";
      if (!inp || !box || !texto) return;

      const etiqueta = canalVal === "soporte"
        ? "Soporte (Email)"
        : (canalVal === "larga_distancia" ? "Chofer Larga Distancia (App Chofer)" : "Chofer / Cadete (App Chofer)");

      const div = document.createElement("div");
      div.style.marginBottom = "6px";
      div.textContent = "[" + etiqueta + "] Vos: " + texto;
      box.appendChild(div);
      box.scrollTop = box.scrollHeight;
      inp.value = "";

      if (canalVal === "soporte") {
        window.location.href = "mailto:" + CORREO_SOPORTE_VIXI + "?subject=" + encodeURIComponent("[VIXI] Mensaje de Soporte Pasajero") + "&body=" + encodeURIComponent(texto);
      }
    }

    inicializarPwaConLogoReal();
    poblarHeaderPaisIdioma();
    poblarReloj24Horas();
    actualizarEtiquetasPaisMoneda();
    cargarGoogleTranslate();
    renderizarViajesLargaDistancia(obtenerCatalogoViajesLargaDistancia());
    renderizarBarraPasajeroVerificado();
    if (!obtenerPerfilPasajero()) {
      abrirModalCondicionesRegistro();
    } else {
      document.getElementById("modalCondicionesRegistro").style.display = "none";
    }
    actualizarUISuspension();
    ocultarTarjetaEstadoPorCompleto();
    detectarUbicacionAutomatica(false);
    refrescarMapa();

    const confNombreGuardado = localStorage.getItem("vixi_confianza_nombre");
    const confTelGuardado = localStorage.getItem("vixi_confianza_tel");
    if (confNombreGuardado) document.getElementById("contactoConfNombre").value = confNombreGuardado;
    if (confTelGuardado) document.getElementById("contactoConfTel").value = confTelGuardado;
  </script>
</body>
</html>
