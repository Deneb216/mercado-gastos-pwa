"use client";

import { useState, useEffect, useRef } from "react";

function Icono({ nombre, grande = false }) {
  const clase = `icono-mono ${grande ? "lg" : ""}`;
  switch (nombre) {
    case "cartera":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
          <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
          <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
        </svg>
      );
    case "plus":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      );
    case "calendario":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "ingresar-dinero":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      );
    case "transferir-gasto":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
      );
    case "alerta":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );
    case "menu":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      );
    case "cerrar":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case "sol":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2" x2="12" y2="4" />
          <line x1="12" y1="20" x2="12" y2="22" />
          <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
          <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
          <line x1="2" y1="12" x2="4" y2="12" />
          <line x1="20" y1="12" x2="22" y2="12" />
          <line x1="4.93" y1="19.07" x2="6.34" y2="17.66" />
          <line x1="17.66" y1="6.34" x2="19.07" y2="4.93" />
        </svg>
      );
    case "luna":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      );
    case "wifi":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      );
    case "wifi-off":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <line x1="2" y1="2" x2="22" y2="22" />
          <path d="M8.5 16.5a5 5 0 0 1 7 0" />
          <path d="M2 8.82a15 15 0 0 1 4.17-2.65" />
          <path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76" />
          <path d="M16.85 11.25a10 10 0 0 1 2.22 1.68" />
          <path d="M5 12.86a10 10 0 0 1 5.17-2.89" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      );
    case "campana":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    case "campana-off":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5" />
          <path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          <line x1="2" y1="2" x2="22" y2="22" />
        </svg>
      );
    case "descargar":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      );
    case "grafica":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case "meta":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "config":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      );
    case "agregar":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      );
    case "lista":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <line x1="8" y1="6" x2="21" y2="6" />
          <line x1="8" y1="12" x2="21" y2="12" />
          <line x1="8" y1="18" x2="21" y2="18" />
          <line x1="3" y1="6" x2="3.01" y2="6" />
          <line x1="3" y1="12" x2="3.01" y2="12" />
          <line x1="3" y1="18" x2="3.01" y2="18" />
        </svg>
      );
    case "eliminar":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case "check":
      return (
        <svg className={clase} viewBox="0 0 24 24">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    default:
      return null;
  }
}

export default function GastosPWA() {
  const toastTimerRef = useRef(null);
  const menuRef = useRef(null);
  const inputConceptoRef = useRef(null);
  const inputPresupuestoRef = useRef(null);

  // Estados financieros
  const [presupuesto, setPresupuesto] = useState(2000);
  const [nuevoPresupuesto, setNuevoPresupuesto] = useState("2000");
  const [movimientos, setMovimientos] = useState([]);

  // Formulario
  const [concepto, setConcepto] = useState("");
  const [monto, setMonto] = useState("");
  const [tipo, setTipo] = useState("gasto");
  const [categoria, setCategoria] = useState("Alimentos");

  // Filtros de Periodo de Tiempo e Historial
  const [periodo, setPeriodo] = useState("todo");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [filtroHistorial, setFiltroHistorial] = useState("todos");

  // Pantallas en móvil/PWA: 'inicio' | 'movimientos' | 'registrar' | 'limites' | 'configuracion'
  const [paginaActiva, setPaginaActiva] = useState("inicio");

  // Estados de UI, Tema, Menú Hamburguesa, Red y Notificaciones
  const [tema, setTema] = useState("noche");
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [toast, setToast] = useState(null);
  const [enLinea, setEnLinea] = useState(true);
  const [permisoNotif, setPermisoNotif] = useState("default");
  const [alertasActivas, setAlertasActivas] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  const lanzarToast = (texto, color = "verde", duracion = 3000) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ texto, color });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, duracion);
  };

  const cambiarPagina = (pagina) => {
    setPaginaActiva(pagina);
    setMenuAbierto(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${pagina}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const sincronizarPermisoNotificaciones = () => {
    if (typeof window === "undefined" || !("Notification" in window)) return;

    const permisoActual = Notification.permission;
    setPermisoNotif(permisoActual);

    if (permisoActual !== "granted") {
      setAlertasActivas(false);
      localStorage.setItem("gastos_alertas_activas", "false");
    } else {
      const preferencia = localStorage.getItem("gastos_alertas_activas");
      setAlertasActivas(preferencia !== "false");
    }
  };

  useEffect(() => {
    const presGuardado = localStorage.getItem("gastos_presupuesto");
    const movsGuardados = localStorage.getItem("gastos_movimientos");

    if (presGuardado) {
      setPresupuesto(Number(presGuardado));
      setNuevoPresupuesto(presGuardado);
    }
    if (movsGuardados) {
      setMovimientos(JSON.parse(movsGuardados));
    }

    const temaGuardado = localStorage.getItem("gastos_tema") || "noche";
    setTema(temaGuardado);
    document.documentElement.setAttribute("data-tema", temaGuardado);

    const hashActual = window.location.hash.replace("#", "");
    if (
      ["inicio", "movimientos", "registrar", "limites", "configuracion"].includes(
        hashActual
      )
    ) {
      setPaginaActiva(hashActual);
    }

    setEnLinea(navigator.onLine);
    const handleOnline = () => setEnLinea(true);
    const handleOffline = () => setEnLinea(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    sincronizarPermisoNotificaciones();
    window.addEventListener("focus", sincronizarPermisoNotificaciones);

    let permissionStatus = null;
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions
        .query({ name: "notifications" })
        .then((status) => {
          permissionStatus = status;
          status.onchange = () => {
            sincronizarPermisoNotificaciones();
            if (status.state !== "granted") {
              lanzarToast(
                "Notificaciones desactivadas desde el navegador",
                "ambar"
              );
            }
          };
        })
        .catch(() => {});
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const handleAppInstalled = () => setDeferredPrompt(null);

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);

    const handleClickFuera = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuAbierto(false);
      }
    };
    document.addEventListener("mousedown", handleClickFuera);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("focus", sincronizarPermisoNotificaciones);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
      document.removeEventListener("mousedown", handleClickFuera);
      if (permissionStatus) permissionStatus.onchange = null;
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const alternarTema = () => {
    const siguienteTema = tema === "noche" ? "dia" : "noche";
    setTema(siguienteTema);
    localStorage.setItem("gastos_tema", siguienteTema);
    document.documentElement.setAttribute("data-tema", siguienteTema);
    lanzarToast(
      siguienteTema === "dia" ? "Modo Día activado" : "Modo Noche activado",
      "verde"
    );
  };

  const prepararAccionRapida = (tipoMovimiento) => {
    setTipo(tipoMovimiento);
    setCategoria(
      tipoMovimiento === "ingreso" ? "Ingreso / Mesada" : "Alimentos"
    );
    cambiarPagina("registrar");
    setTimeout(() => {
      inputConceptoRef.current?.focus();
    }, 60);
  };

  // Filtrado por Periodo de Tiempo
  const movimientosFiltradosPeriodo = movimientos.filter((mov) => {
    const ms = mov.timestamp || mov.id;
    const fechaMov = new Date(ms);
    const ahora = new Date();

    if (periodo === "hoy") {
      return (
        fechaMov.getDate() === ahora.getDate() &&
        fechaMov.getMonth() === ahora.getMonth() &&
        fechaMov.getFullYear() === ahora.getFullYear()
      );
    }

    if (periodo === "semana") {
      const hace7Dias = new Date();
      hace7Dias.setHours(0, 0, 0, 0);
      hace7Dias.setDate(ahora.getDate() - 6);
      return fechaMov >= hace7Dias;
    }

    if (periodo === "mes") {
      return (
        fechaMov.getMonth() === ahora.getMonth() &&
        fechaMov.getFullYear() === ahora.getFullYear()
      );
    }

    if (periodo === "rango") {
      if (fechaInicio) {
        const inicio = new Date(`${fechaInicio}T00:00:00`);
        if (fechaMov < inicio) return false;
      }
      if (fechaFin) {
        const fin = new Date(`${fechaFin}T23:59:59`);
        if (fechaMov > fin) return false;
      }
      return true;
    }

    return true;
  });

  // Historial filtrado por tipo
  const movimientosHistorial = movimientosFiltradosPeriodo.filter((mov) => {
    if (filtroHistorial === "todos") return true;
    return mov.tipo === filtroHistorial;
  });

  // Últimos 4 movimientos recientes globales para la pantalla de Inicio
  const movimientosRecientes = movimientos.slice(0, 4);

  // Cálculos del periodo (para pantalla Movimientos y escritorio)
  const totalIngresosExtraPeriodo = movimientosFiltradosPeriodo
    .filter((m) => m.tipo === "ingreso")
    .reduce((acc, m) => acc + m.monto, 0);

  const totalIngresosGlobales = presupuesto + totalIngresosExtraPeriodo;

  const totalEgresosPeriodo = movimientosFiltradosPeriodo
    .filter((m) => m.tipo === "gasto")
    .reduce((acc, m) => acc + m.monto, 0);

  // Cálculos totales (para pantalla Inicio y Límites)
  const totalIngresosExtraGlobal = movimientos
    .filter((m) => m.tipo === "ingreso")
    .reduce((acc, m) => acc + m.monto, 0);

  const totalIngresosInicio = presupuesto + totalIngresosExtraGlobal;

  const totalEgresosGlobal = movimientos
    .filter((m) => m.tipo === "gasto")
    .reduce((acc, m) => acc + m.monto, 0);

  const saldoDisponibleInicio = totalIngresosInicio - totalEgresosGlobal;

  const porcentajeConsumido =
    presupuesto > 0
      ? Math.min((totalEgresosGlobal / presupuesto) * 100, 100)
      : 0;
  const porcentajeReal =
    presupuesto > 0 ? (totalEgresosGlobal / presupuesto) * 100 : 0;

  const limiteSuperado = totalEgresosGlobal > presupuesto;
  const montoExcedido = Math.max(totalEgresosGlobal - presupuesto, 0);

  // Datos gráfica del periodo
  const maximoGrafica = Math.max(totalIngresosGlobales, totalEgresosPeriodo, 1);
  const anchoBarraIngresos = (totalIngresosGlobales / maximoGrafica) * 100;
  const anchoBarraGastos = (totalEgresosPeriodo / maximoGrafica) * 100;

  const sumaFlujo = totalIngresosGlobales + totalEgresosPeriodo;
  const pctIngresosDonut =
    sumaFlujo > 0 ? Math.round((totalIngresosGlobales / sumaFlujo) * 100) : 100;
  const pctGastosDonut = sumaFlujo > 0 ? 100 - pctIngresosDonut : 0;

  const radio = 46;
  const circunferencia = 2 * Math.PI * radio;
  const trazoGastos = (pctGastosDonut / 100) * circunferencia;

  const toggleAlertas = async () => {
    if (!("Notification" in window)) {
      lanzarToast("Tu navegador no soporta notificaciones nativas.", "rojo");
      return;
    }

    if (permisoNotif === "granted" && alertasActivas) {
      setAlertasActivas(false);
      localStorage.setItem("gastos_alertas_activas", "false");
      lanzarToast("Alertas de presupuesto apagadas", "ambar");
      return;
    }

    if (permisoNotif === "granted" && !alertasActivas) {
      setAlertasActivas(true);
      localStorage.setItem("gastos_alertas_activas", "true");
      lanzarToast("Alertas de presupuesto activadas", "verde");
      return;
    }

    if (Notification.permission === "denied") {
      setPermisoNotif("denied");
      setAlertasActivas(false);
      lanzarToast(
        "Permiso bloqueado. Habilítalo en los ajustes del navegador.",
        "rojo"
      );
      return;
    }

    try {
      const resultado = await Notification.requestPermission();
      setPermisoNotif(resultado);

      if (resultado === "granted") {
        setAlertasActivas(true);
        localStorage.setItem("gastos_alertas_activas", "true");
        lanzarToast("Alertas de presupuesto activadas", "verde");
      } else {
        setAlertasActivas(false);
        localStorage.setItem("gastos_alertas_activas", "false");
        lanzarToast(
          "Permiso denegado. La app seguirá funcionando sin bloqueos.",
          "ambar"
        );
      }
    } catch (error) {
      console.error("Error al solicitar permiso:", error);
    }
  };

  const verificarAlertaPresupuesto = async (nuevosEgresos, limiteActual) => {
    if (limiteActual <= 0) return;
    const porcentaje = (nuevosEgresos / limiteActual) * 100;

    if (
      porcentaje >= 80 &&
      alertasActivas &&
      "Notification" in window &&
      Notification.permission === "granted"
    ) {
      const exceso = nuevosEgresos - limiteActual;
      const titulo =
        nuevosEgresos > limiteActual
          ? "¡Límite de Presupuesto Excedido!"
          : porcentaje === 100
          ? "Presupuesto Agotado al 100%"
          : "Alerta de Presupuesto (80%+)";

      const cuerpo =
        nuevosEgresos > limiteActual
          ? `Te pasaste del límite por $${exceso.toFixed(
              2
            )} MXN (Gastado: $${nuevosEgresos.toFixed(
              2
            )} de $${limiteActual.toFixed(2)} MXN).`
          : `Has consumido el ${porcentaje.toFixed(
              0
            )}% ($${nuevosEgresos.toFixed(2)} de $${limiteActual.toFixed(
              2
            )} MXN) de tu presupuesto.`;

      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.ready;
        reg.showNotification(titulo, {
          body: cuerpo,
          icon: "/icons/icon-192x192.png",
          vibrate: [200, 100, 200],
          tag: "alerta-presupuesto",
        });
      } else {
        new Notification(titulo, { body: cuerpo });
      }
    }
  };

  const guardarPresupuesto = (e) => {
    e.preventDefault();
    const valor = parseFloat(nuevoPresupuesto);
    if (isNaN(valor) || valor <= 0) return;

    setPresupuesto(valor);
    localStorage.setItem("gastos_presupuesto", valor.toString());

    if (totalEgresosGlobal > valor) {
      const exceso = totalEgresosGlobal - valor;
      lanzarToast(
        `¡Alerta! Tus gastos superan el nuevo límite por $${exceso.toFixed(
          2
        )} MXN`,
        "rojo",
        4000
      );
    } else {
      lanzarToast(
        `Presupuesto actualizado a $${valor.toFixed(2)} MXN`,
        "verde"
      );
    }

    verificarAlertaPresupuesto(totalEgresosGlobal, valor);
  };

  const registrarMovimiento = (e) => {
    e.preventDefault();
    const valorMonto = parseFloat(monto);
    if (!concepto.trim() || isNaN(valorMonto) || valorMonto <= 0) return;

    const ahora = Date.now();
    const nuevo = {
      id: ahora,
      timestamp: ahora,
      concepto: concepto.trim(),
      monto: valorMonto,
      tipo,
      categoria,
      fecha: new Date(ahora).toLocaleDateString("es-MX", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const actualizados = [nuevo, ...movimientos];
    setMovimientos(actualizados);
    localStorage.setItem("gastos_movimientos", JSON.stringify(actualizados));

    setConcepto("");
    setMonto("");

    if (tipo === "ingreso") {
      lanzarToast(
        `Ingreso acreditado: +$${valorMonto.toFixed(2)} MXN`,
        "verde"
      );
    } else {
      const nuevosEgresos = totalEgresosGlobal + valorMonto;

      if (nuevosEgresos > presupuesto) {
        const exceso = nuevosEgresos - presupuesto;
        lanzarToast(
          `¡Límite superado! Excediste tu presupuesto por $${exceso.toFixed(
            2
          )} MXN`,
          "rojo",
          4000
        );
      } else {
        lanzarToast(`Gasto registrado: -$${valorMonto.toFixed(2)} MXN`, "ambar");
      }

      verificarAlertaPresupuesto(nuevosEgresos, presupuesto);
    }
  };

  const eliminarMovimiento = (id) => {
    const filtrados = movimientos.filter((m) => m.id !== id);
    setMovimientos(filtrados);
    localStorage.setItem("gastos_movimientos", JSON.stringify(filtrados));
    lanzarToast("Movimiento eliminado", "rojo");
  };

  const instalarApp = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setMenuAbierto(false);
  };

  const etiquetaPeriodo = {
    hoy: "Hoy",
    semana: "Últimos 7 días",
    mes: "Este mes",
    todo: "Todo el historial",
    rango: "Rango personalizado",
  }[periodo];

  return (
    <div>
      {/* Encabezado Azul visible en todas las ventanas */}
      <header className="mp-header">
        <div className="mp-header-inner" ref={menuRef}>
          <div className="mp-saludo">
            <div className="mp-avatar">
              <Icono nombre="cartera" grande />
            </div>
            <div className="mp-saludo-texto">
              <small>Tu cartera digital</small>
              <strong>Mercado Gastos</strong>
            </div>
          </div>

          <div className="mp-header-derecha">
            {/* Botón siempre visible para encender y apagar alertas en todas las ventanas */}
            <button
              type="button"
              onClick={toggleAlertas}
              className={`btn-header-alertas ${
                alertasActivas
                  ? "activas"
                  : permisoNotif === "denied"
                  ? "bloqueadas"
                  : ""
              }`}
              title="Encender o apagar alertas de presupuesto"
            >
              <Icono nombre={alertasActivas ? "campana" : "campana-off"} />
              <span>
                {alertasActivas ? "Alertas ON" : "Alertas OFF"}
              </span>
            </button>

            <span className={`badge-red ${enLinea ? "online" : "offline"}`}>
              <Icono nombre={enLinea ? "wifi" : "wifi-off"} />
              {enLinea ? "En línea" : "Offline"}
            </span>

            {/* Menú Hamburguesa (solo visible en Web/Desktop; oculto en móvil) */}
            <button
              onClick={() => setMenuAbierto(!menuAbierto)}
              className="btn-hamburguesa"
              aria-label="Abrir menú"
            >
              <Icono nombre={menuAbierto ? "cerrar" : "menu"} grande />
            </button>
          </div>

          {/* Dropdown Menú Hamburguesa (solo Web) */}
          {menuAbierto && (
            <div className="menu-dropdown">
              <span className="menu-seccion-titulo">Apariencia y Alertas</span>

              <button onClick={alternarTema} className="menu-item">
                <span className="menu-item-izq">
                  <Icono nombre={tema === "noche" ? "sol" : "luna"} />
                  {tema === "noche" ? "Modo Día" : "Modo Noche"}
                </span>
                <span className="menu-pill">
                  {tema === "noche" ? "Oscuro" : "Claro"}
                </span>
              </button>

              <button onClick={toggleAlertas} className="menu-item">
                <span className="menu-item-izq">
                  <Icono nombre="campana" />
                  Alertas (80%+)
                </span>
                <span
                  className={`menu-pill ${
                    alertasActivas
                      ? "on"
                      : permisoNotif === "denied"
                      ? "off"
                      : ""
                  }`}
                >
                  {alertasActivas
                    ? "Activas"
                    : permisoNotif === "denied"
                    ? "Bloqueadas"
                    : "Apagadas"}
                </span>
              </button>

              {deferredPrompt && (
                <button
                  onClick={instalarApp}
                  className="menu-item instalar"
                >
                  <span className="menu-item-izq">
                    <Icono nombre="descargar" />
                    Instalar Aplicación
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="mp-main">
        {/* Selector de Periodo de Tiempo: solo visible en Movimientos en móvil */}
        <section
          className={`periodo-bar ${
            paginaActiva !== "movimientos" ? "seccion-movil-oculta" : ""
          }`}
        >
          <div className="periodo-titulo">
            <Icono nombre="calendario" />
            <span>Periodo: {etiquetaPeriodo}</span>
          </div>

          <div className="periodo-pills">
            <button
              type="button"
              onClick={() => setPeriodo("hoy")}
              className={`pill-periodo ${periodo === "hoy" ? "activo" : ""}`}
            >
              Hoy
            </button>
            <button
              type="button"
              onClick={() => setPeriodo("semana")}
              className={`pill-periodo ${periodo === "semana" ? "activo" : ""}`}
            >
              7 días
            </button>
            <button
              type="button"
              onClick={() => setPeriodo("mes")}
              className={`pill-periodo ${periodo === "mes" ? "activo" : ""}`}
            >
              Este mes
            </button>
            <button
              type="button"
              onClick={() => setPeriodo("todo")}
              className={`pill-periodo ${periodo === "todo" ? "activo" : ""}`}
            >
              Todo
            </button>
            <button
              type="button"
              onClick={() => setPeriodo("rango")}
              className={`pill-periodo ${periodo === "rango" ? "activo" : ""}`}
            >
              Por fechas
            </button>
          </div>

          {periodo === "rango" && (
            <div className="rango-fechas-wrap">
              <input
                type="date"
                value={fechaInicio}
                onChange={(e) => setFechaInicio(e.target.value)}
                className="input-fecha"
                aria-label="Fecha inicial"
              />
              <span
                style={{ fontSize: "0.8rem", color: "var(--texto-secundario)" }}
              >
                a
              </span>
              <input
                type="date"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
                className="input-fecha"
                aria-label="Fecha final"
              />
            </div>
          )}
        </section>

        {/* Alerta Persistente al pasar o acercarse al límite */}
        {limiteSuperado ? (
          <div className="alerta-banner critica" role="alert">
            <Icono nombre="alerta" grande />
            <div className="alerta-banner-texto">
              <strong>¡Límite de presupuesto superado!</strong>
              <span>
                Tus gastos totales suman{" "}
                <strong>${totalEgresosGlobal.toFixed(2)} MXN</strong> y tu tope
                es de <strong>${presupuesto.toFixed(2)} MXN</strong> (Excedido
                por <strong>${montoExcedido.toFixed(2)} MXN</strong>).
              </span>
            </div>
          </div>
        ) : (
          presupuesto > 0 &&
          (totalEgresosGlobal / presupuesto) * 100 >= 80 && (
            <div className="alerta-banner preventiva" role="status">
              <Icono nombre="alerta" grande />
              <div className="alerta-banner-texto">
                <strong>Estás cerca de agotar tu presupuesto</strong>
                <span>
                  Llevas consumido el{" "}
                  <strong>
                    {((totalEgresosGlobal / presupuesto) * 100).toFixed(1)}%
                  </strong>{" "}
                  (${totalEgresosGlobal.toFixed(2)} de ${presupuesto.toFixed(2)}{" "}
                  MXN).
                </span>
              </div>
            </div>
          )
        )}

        {/* En Web (Desktop) todo está en la misma página; en Móvil/PWA se muestra la pantalla activa */}
        <div className="mp-grid">
          {/* Columna Izquierda */}
          <aside className="mp-columna">
            {/* PANTALLA 1: INICIO (Gasto, Presupuesto y Recientes) */}
            <section
              id="inicio"
              className={`mp-wallet-card ${
                paginaActiva !== "inicio" ? "seccion-movil-oculta" : ""
              }`}
            >
              <div className="mp-wallet-header">
                <span className="mp-wallet-label">Dinero disponible</span>
                <span className="mp-rendimiento-pill">100% Offline</span>
              </div>

              <div className="mp-saldo-cifra">
                ${saldoDisponibleInicio.toFixed(2)}
              </div>

              {/* Resumen de Ingresos y Gastos */}
              <div className="mp-flujo-resumen">
                <div className="mp-flujo-item">
                  <span>Ingresos totales</span>
                  <strong className="pos">
                    +${totalIngresosInicio.toFixed(2)}
                  </strong>
                </div>
                <div className="mp-flujo-item">
                  <span>Gasto total</span>
                  <strong className="neg">
                    -${totalEgresosGlobal.toFixed(2)}
                  </strong>
                </div>
              </div>

              {/* Resumen de Presupuesto en Inicio */}
              <div className="inicio-presupuesto-box">
                <div className="inicio-presupuesto-top">
                  <span>Presupuesto consumido</span>
                  <strong>
                    ${totalEgresosGlobal.toFixed(2)} / $
                    {presupuesto.toFixed(2)}
                  </strong>
                </div>
                <div className="barra-bg" style={{ marginBottom: 0 }}>
                  <div
                    className={`barra-fill ${
                      porcentajeReal >= 100
                        ? "peligro"
                        : porcentajeReal >= 80
                        ? "advertencia"
                        : ""
                    }`}
                    style={{ width: `${porcentajeConsumido}%` }}
                  >
                    {porcentajeReal >= 16
                      ? `${porcentajeReal.toFixed(0)}%`
                      : ""}
                  </div>
                </div>
              </div>

              {/* Accesos Rápidos Circulares estilo Mercado Pago */}
              <div className="mp-quick-actions">
                <button
                  type="button"
                  onClick={() => prepararAccionRapida("ingreso")}
                  className="mp-action-btn"
                >
                  <span className="mp-action-circle">
                    <Icono nombre="ingresar-dinero" />
                  </span>
                  <span>Añadir</span>
                </button>

                <button
                  type="button"
                  onClick={() => prepararAccionRapida("gasto")}
                  className="mp-action-btn"
                >
                  <span className="mp-action-circle">
                    <Icono nombre="transferir-gasto" />
                  </span>
                  <span>Gastar</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    cambiarPagina("limites");
                    setTimeout(() => inputPresupuestoRef.current?.focus(), 60);
                  }}
                  className="mp-action-btn"
                >
                  <span className="mp-action-circle">
                    <Icono nombre="meta" />
                  </span>
                  <span>Límites</span>
                </button>

                <button
                  type="button"
                  onClick={() => cambiarPagina("configuracion")}
                  className="mp-action-btn"
                >
                  <span className="mp-action-circle">
                    <Icono nombre="config" />
                  </span>
                  <span>Config.</span>
                </button>
              </div>
            </section>

            {/* Recientes en Inicio (Solo visible en móvil/PWA dentro de Inicio) */}
            <section
              className={`mp-card solo-movil ${
                paginaActiva !== "inicio" ? "seccion-movil-oculta" : ""
              }`}
            >
              <h3 className="mp-card-title">
                <span className="mp-card-title-izq">
                  <Icono nombre="lista" />
                  Movimientos recientes
                </span>
                {movimientos.length > 0 && (
                  <button
                    type="button"
                    onClick={() => cambiarPagina("movimientos")}
                    className="btn-ver-todo"
                  >
                    Ver todos
                  </button>
                )}
              </h3>

              {movimientosRecientes.length === 0 ? (
                <p
                  style={{
                    color: "var(--texto-secundario)",
                    fontSize: "0.9rem",
                  }}
                >
                  Sin movimientos recientes. Presiona el botón{" "}
                  <strong>+</strong> del centro abajo para registrar un gasto o
                  ingreso.
                </p>
              ) : (
                <div className="movimientos-lista">
                  {movimientosRecientes.map((mov) => (
                    <div key={mov.id} className="mov-fila">
                      <div className="mov-izq">
                        <div className={`mov-circulo-ico ${mov.tipo}`}>
                          <Icono
                            nombre={
                              mov.tipo === "ingreso"
                                ? "ingresar-dinero"
                                : "transferir-gasto"
                            }
                          />
                        </div>
                        <div className="mov-detalle">
                          <strong>{mov.concepto}</strong>
                          <small>
                            {mov.categoria} • {mov.fecha}
                          </small>
                        </div>
                      </div>

                      <div className="mov-der">
                        <span className={`mov-cantidad ${mov.tipo}`}>
                          {mov.tipo === "ingreso" ? "+" : "-"}$
                          {mov.monto.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* PANTALLA CENTRAL (+): AÑADIR O GASTAR */}
            <section
              id="registrar"
              className={`mp-card ${
                paginaActiva !== "registrar" ? "seccion-movil-oculta" : ""
              }`}
            >
              <h3 className="mp-card-title">
                <span className="mp-card-title-izq">
                  <Icono nombre="agregar" />
                  Añadir ingreso o gasto
                </span>
              </h3>

              <form onSubmit={registrarMovimiento} className="campo-grupo">
                <div className="tipo-switch">
                  <button
                    type="button"
                    onClick={() => {
                      setTipo("gasto");
                      if (categoria === "Ingreso / Mesada") {
                        setCategoria("Alimentos");
                      }
                    }}
                    className={`tipo-switch-btn ${
                      tipo === "gasto" ? "activo-gasto" : ""
                    }`}
                  >
                    <Icono nombre="transferir-gasto" />
                    Gastar (-)
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTipo("ingreso");
                      setCategoria("Ingreso / Mesada");
                    }}
                    className={`tipo-switch-btn ${
                      tipo === "ingreso" ? "activo-ingreso" : ""
                    }`}
                  >
                    <Icono nombre="ingresar-dinero" />
                    Añadir (+)
                  </button>
                </div>

                <input
                  ref={inputConceptoRef}
                  type="text"
                  required
                  value={concepto}
                  onChange={(e) => setConcepto(e.target.value)}
                  placeholder="Concepto (ej. Transporte, Comida, Copias)"
                  className="input-mp"
                />

                <div className="fila-doble">
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    value={monto}
                    onChange={(e) => setMonto(e.target.value)}
                    placeholder="Monto ($)"
                    className="input-mp"
                  />
                  <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    className="input-mp"
                  >
                    <option value="Alimentos">Alimentos</option>
                    <option value="Transporte">Transporte</option>
                    <option value="Materiales Escolares">Materiales</option>
                    <option value="Copias / Impresiones">Copias</option>
                    <option value="Ingreso / Mesada">Ingreso</option>
                    <option value="Otros">Otros</option>
                  </select>
                </div>

                <button type="submit" className="btn-mp-primario">
                  <Icono nombre="check" />
                  {tipo === "gasto" ? "Registrar gasto" : "Añadir ingreso"}
                </button>
              </form>
            </section>

            {/* PANTALLA DE LÍMITES */}
            <section
              id="limites"
              className={`mp-card ${limiteSuperado ? "excedido" : ""} ${
                paginaActiva !== "limites" ? "seccion-movil-oculta" : ""
              }`}
            >
              <h3 className="mp-card-title">
                <span className="mp-card-title-izq">
                  <Icono nombre="meta" />
                  Límites de presupuesto
                </span>
              </h3>

              <form onSubmit={guardarPresupuesto} className="presupuesto-form">
                <input
                  ref={inputPresupuestoRef}
                  type="number"
                  step="0.01"
                  min="1"
                  value={nuevoPresupuesto}
                  onChange={(e) => setNuevoPresupuesto(e.target.value)}
                  className="input-mp"
                  placeholder="Ej. 2000"
                />
                <button type="submit" className="btn-mp-primario">
                  Fijar
                </button>
              </form>

              <div className="barra-bg">
                <div
                  className={`barra-fill ${
                    porcentajeReal >= 100
                      ? "peligro"
                      : porcentajeReal >= 80
                      ? "advertencia"
                      : ""
                  }`}
                  style={{ width: `${porcentajeConsumido}%` }}
                >
                  {porcentajeReal >= 14 ? `${porcentajeReal.toFixed(0)}%` : ""}
                </div>
              </div>

              <div className="presupuesto-meta">
                <span>
                  Gastado: <strong>${totalEgresosGlobal.toFixed(2)}</strong> (
                  {porcentajeReal.toFixed(1)}%)
                </span>
                <span>
                  Tope: <strong>${presupuesto.toFixed(2)}</strong>
                </span>
              </div>

              {limiteSuperado && (
                <p className="texto-exceso">
                  <Icono nombre="alerta" />
                  Excedido globalmente por +${montoExcedido.toFixed(2)} MXN
                </p>
              )}
            </section>

            {/* PANTALLA DE CONFIGURACIÓN (A un lado de Límites) */}
            <section
              id="configuracion"
              className={`mp-card ${
                paginaActiva !== "configuracion" ? "seccion-movil-oculta" : ""
              }`}
            >
              <h3 className="mp-card-title">
                <span className="mp-card-title-izq">
                  <Icono nombre="config" />
                  Configuración
                </span>
              </h3>

              <div className="config-lista">
                <button
                  type="button"
                  onClick={alternarTema}
                  className="menu-item"
                >
                  <span className="menu-item-izq">
                    <Icono nombre={tema === "noche" ? "sol" : "luna"} />
                    {tema === "noche" ? "Cambiar a Modo Día" : "Cambiar a Modo Noche"}
                  </span>
                  <span className="menu-pill">
                    {tema === "noche" ? "Oscuro" : "Claro"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggleAlertas}
                  className="menu-item"
                >
                  <span className="menu-item-izq">
                    <Icono nombre={alertasActivas ? "campana" : "campana-off"} />
                    Alertas de presupuesto (80%+)
                  </span>
                  <span
                    className={`menu-pill ${
                      alertasActivas
                        ? "on"
                        : permisoNotif === "denied"
                        ? "off"
                        : ""
                    }`}
                  >
                    {alertasActivas
                      ? "Encendidas"
                      : permisoNotif === "denied"
                      ? "Bloqueadas"
                      : "Apagadas"}
                  </span>
                </button>

                {deferredPrompt && (
                  <button
                    type="button"
                    onClick={instalarApp}
                    className="menu-item instalar"
                  >
                    <span className="menu-item-izq">
                      <Icono nombre="descargar" />
                      Instalar Aplicación en dispositivo
                    </span>
                  </button>
                )}

                <div className="config-info-box">
                  <div className="config-info-row">
                    <span>Estado de conexión</span>
                    <strong>{enLinea ? "En línea" : "Modo sin conexión"}</strong>
                  </div>
                  <div className="config-info-row">
                    <span>Almacenamiento local</span>
                    <strong>Activo (100% Offline)</strong>
                  </div>
                </div>
              </div>
            </section>
          </aside>

          {/* Columna Derecha */}
          <section className="mp-columna">
            {/* PANTALLA DE MOVIMIENTOS: GRÁFICA + HISTORIAL */}
            <div
              id="movimientos"
              className={`mp-card ${
                paginaActiva !== "movimientos" ? "seccion-movil-oculta" : ""
              }`}
            >
              <h3 className="mp-card-title">
                <span className="mp-card-title-izq">
                  <Icono nombre="grafica" />
                  Balance ({etiquetaPeriodo})
                </span>
              </h3>

              <div className="grafica-contenedor">
                <div className="barras-lista">
                  <div>
                    <div className="barra-etiqueta">
                      <span>Ingresos (Base + Extra)</span>
                      <span>${totalIngresosGlobales.toFixed(2)} MXN</span>
                    </div>
                    <div className="barra-pista">
                      <div
                        className="barra-progreso-ing"
                        style={{ width: `${anchoBarraIngresos}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="barra-etiqueta">
                      <span>Gastos del periodo</span>
                      <span>${totalEgresosPeriodo.toFixed(2)} MXN</span>
                    </div>
                    <div className="barra-pista">
                      <div
                        className="barra-progreso-gas"
                        style={{ width: `${anchoBarraGastos}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="donut-wrap">
                  <svg width="124" height="124" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r={radio}
                      fill="none"
                      stroke="#009ee3"
                      strokeWidth="14"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={radio}
                      fill="none"
                      stroke="#fb7185"
                      strokeWidth="14"
                      strokeDasharray={`${trazoGastos} ${circunferencia}`}
                      transform="rotate(-90 60 60)"
                    />
                    <text
                      x="60"
                      y="64"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill="currentColor"
                    >
                      {pctGastosDonut}% Gasto
                    </text>
                  </svg>

                  <div className="donut-leyenda">
                    <span className="leyenda-tag">
                      <span
                        className="leyenda-cuadro"
                        style={{ backgroundColor: "#009ee3" }}
                      />
                      Ingresos ({pctIngresosDonut}%)
                    </span>
                    <span className="leyenda-tag">
                      <span
                        className="leyenda-cuadro"
                        style={{ backgroundColor: "#fb7185" }}
                      />
                      Gastos ({pctGastosDonut}%)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`mp-card ${
                paginaActiva !== "movimientos" ? "seccion-movil-oculta" : ""
              }`}
            >
              <h3 className="mp-card-title">
                <span className="mp-card-title-izq">
                  <Icono nombre="lista" />
                  Movimientos ({movimientosHistorial.length})
                </span>

                <div className="historial-filtros">
                  <button
                    type="button"
                    onClick={() => setFiltroHistorial("todos")}
                    className={`btn-subfiltro ${
                      filtroHistorial === "todos" ? "activo" : ""
                    }`}
                  >
                    Todos
                  </button>
                  <button
                    type="button"
                    onClick={() => setFiltroHistorial("gasto")}
                    className={`btn-subfiltro ${
                      filtroHistorial === "gasto" ? "activo" : ""
                    }`}
                  >
                    Gastos
                  </button>
                  <button
                    type="button"
                    onClick={() => setFiltroHistorial("ingreso")}
                    className={`btn-subfiltro ${
                      filtroHistorial === "ingreso" ? "activo" : ""
                    }`}
                  >
                    Ingresos
                  </button>
                </div>
              </h3>

              {movimientosHistorial.length === 0 ? (
                <p
                  style={{
                    color: "var(--texto-secundario)",
                    fontSize: "0.92rem",
                  }}
                >
                  No hay movimientos en este periodo con el filtro seleccionado.
                </p>
              ) : (
                <div className="movimientos-lista">
                  {movimientosHistorial.map((mov) => (
                    <div key={mov.id} className="mov-fila">
                      <div className="mov-izq">
                        <div className={`mov-circulo-ico ${mov.tipo}`}>
                          <Icono
                            nombre={
                              mov.tipo === "ingreso"
                                ? "ingresar-dinero"
                                : "transferir-gasto"
                            }
                          />
                        </div>
                        <div className="mov-detalle">
                          <strong>{mov.concepto}</strong>
                          <small>
                            {mov.categoria} • {mov.fecha}
                          </small>
                        </div>
                      </div>

                      <div className="mov-der">
                        <span className={`mov-cantidad ${mov.tipo}`}>
                          {mov.tipo === "ingreso" ? "+" : "-"}$
                          {mov.monto.toFixed(2)}
                        </span>
                        <button
                          onClick={() => eliminarMovimiento(mov.id)}
                          className="btn-borrar"
                          title="Eliminar movimiento"
                        >
                          <Icono nombre="eliminar" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Barra Inferior Móvil/PWA de 5 espacios: Inicio | Movimientos | (+) | Límites | Config. */}
      <nav className="mp-bottom-nav" aria-label="Navegación principal">
        <button
          type="button"
          onClick={() => cambiarPagina("inicio")}
          className={`nav-tab-btn ${paginaActiva === "inicio" ? "activo" : ""}`}
        >
          <Icono nombre="cartera" />
          <span>Inicio</span>
        </button>

        <button
          type="button"
          onClick={() => cambiarPagina("movimientos")}
          className={`nav-tab-btn ${
            paginaActiva === "movimientos" ? "activo" : ""
          }`}
        >
          <Icono nombre="lista" />
          <span>Movimientos</span>
        </button>

        <div className="nav-plus-wrap">
          <button
            type="button"
            onClick={() => cambiarPagina("registrar")}
            className={`nav-plus-btn ${
              paginaActiva === "registrar" ? "activo" : ""
            }`}
            aria-label="Añadir o gastar"
          >
            <Icono nombre="plus" grande />
          </button>
          <span className="nav-plus-label">Registrar</span>
        </div>

        <button
          type="button"
          onClick={() => cambiarPagina("limites")}
          className={`nav-tab-btn ${
            paginaActiva === "limites" ? "activo" : ""
          }`}
        >
          <Icono nombre="meta" />
          <span>Límites</span>
        </button>

        <button
          type="button"
          onClick={() => cambiarPagina("configuracion")}
          className={`nav-tab-btn ${
            paginaActiva === "configuracion" ? "activo" : ""
          }`}
        >
          <Icono nombre="config" />
          <span>Config.</span>
        </button>
      </nav>

      {/* Toast flotante */}
      {toast && (
        <div className={`toast ${toast.color}`}>
          <Icono
            nombre={
              toast.color === "verde"
                ? "check"
                : toast.color === "ambar"
                ? "transferir-gasto"
                : "alerta"
            }
          />
          {toast.texto}
        </div>
      )}
    </div>
  );
}