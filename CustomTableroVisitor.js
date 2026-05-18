// @ts-nocheck
// CustomTableroVisitor.js
// Extiende el Visitor generado por ANTLR para interpretar el lenguaje Tablero.
// NO modificar los archivos en /generated — este archivo no se regenera.

import TableroVisitor from './generated/TableroVisitor.js';

export default class CustomTableroVisitor extends TableroVisitor {

  constructor() {
    super();
    // Memoria del intérprete
    this.fuentes  = new Map(); // nombre -> { tipo, ruta }
    this.metricas = new Map(); // nombre -> { agregacion, campo, valor }
    this.graficos = new Map(); // nombre -> { tipo, usar }
    this.filtros  = [];        // lista de { campo, operador, valor }
    this.alertas  = [];        // lista de { id, operador, valor, mensaje }
  }

  // ─── programa ──────────────────────────────────────────────────────────────
  visitPrograma(ctx) {
    const nombre = ctx.IDENTIFICADOR().getText();
    console.log(`\n Tablero: "${nombre}"`);
    console.log('─'.repeat(50));

    // Visitar todos los elementos
    this.visitChildren(ctx);

    // Mostrar resumen final
    this._mostrarResumen();
    return null;
  }

  // ─── elemento ──────────────────────────────────────────────────────────────
  visitElemento(ctx) {
    return this.visitChildren(ctx);
  }

  // ─── fuente ────────────────────────────────────────────────────────────────
  visitFuente(ctx) {
    const nombre = ctx.IDENTIFICADOR().getText();
    const tipo   = ctx.tipo_fuente().getText();
    const ruta   = ctx.CADENA().getText().replace(/"/g, '');

    this.fuentes.set(nombre, { tipo, ruta });
    console.log(`\n   FUENTE registrada:`);
    console.log(`     Nombre : ${nombre}`);
    console.log(`     Tipo   : ${tipo.toUpperCase()}`);
    console.log(`     Ruta   : ${ruta}`);
    return null;
  }

  // ─── metrica ───────────────────────────────────────────────────────────────
  visitMetrica(ctx) {
    const nombre     = ctx.IDENTIFICADOR().getText();
    const agregacion = ctx.agregacion().getText();
    const campo      = ctx.campo().getText();

    // Simulamos un valor calculado para la interpretación
    const valorSimulado = this._simularAgregacion(agregacion, campo);

    this.metricas.set(nombre, { agregacion, campo, valor: valorSimulado });
    console.log(`\n   MÉTRICA registrada:`);
    console.log(`     Nombre     : ${nombre}`);
    console.log(`     Operación  : ${agregacion}(${campo})`);
    console.log(`     Valor sim. : ${valorSimulado}`);
    return null;
  }

  // ─── grafico ───────────────────────────────────────────────────────────────
  visitGrafico(ctx) {
    const nombre     = ctx.IDENTIFICADOR(0).getText();
    const tipoGraf   = ctx.tipo_grafico().getText();
    const metricaRef = ctx.IDENTIFICADOR(1).getText();

    this.graficos.set(nombre, { tipo: tipoGraf, usar: metricaRef });
    console.log(`\n   GRÁFICO registrado:`);
    console.log(`     Nombre  : ${nombre}`);
    console.log(`     Tipo    : ${tipoGraf}`);
    console.log(`     Métrica : ${metricaRef}`);

    // Verificamos que la métrica referenciada exista
    if (!this.metricas.has(metricaRef)) {
      console.log(`     ⚠️  Advertencia: la métrica "${metricaRef}" no fue definida antes.`);
    }
    return null;
  }

  // ─── filtro ────────────────────────────────────────────────────────────────
  visitFiltro(ctx) {
    const campo    = ctx.campo().getText();
    const op       = ctx.operador().getText();
    const val      = ctx.valor().getText().replace(/"/g, '');

    this.filtros.push({ campo, op, val });
    console.log(`\n   FILTRO aplicado:`);
    console.log(`     Condición: ${campo} ${op} "${val}"`);
    return null;
  }

  // ─── alerta ────────────────────────────────────────────────────────────────
  visitAlerta(ctx) {
    const id      = ctx.IDENTIFICADOR().getText();
    const op      = ctx.operador().getText();
    const val     = ctx.valor().getText().replace(/"/g, '');
    const mensaje = ctx.CADENA().getText().replace(/"/g, '');

    this.alertas.push({ id, op, val, mensaje });
    console.log(`\n   ALERTA definida:`);
    console.log(`     Condición : si ${id} ${op} ${val}`);
    console.log(`     Mensaje   : "${mensaje}"`);

    // Evaluar la alerta si la métrica existe
    if (this.metricas.has(id)) {
      const metrica = this.metricas.get(id);
      const dispara = this._evaluarCondicion(metrica.valor, op, val);
      console.log(`     Estado    : ${dispara ? ' DISPARADA' : ' sin disparar'}`);
    } else {
      console.log(`     Estado    :   métrica "${id}" no definida, no se puede evaluar.`);
    }
    return null;
  }

  // ─── Visitar hijos (nodos sin semántica propia) ────────────────────────────
  visitChildren(ctx) {
    if (!ctx.children) return null;
    for (const child of ctx.children) {
      if (child.accept) child.accept(this);
    }
    return null;
  }

  // ─── Helpers ───────────────────────────────────────────────────────────────
  _simularAgregacion(agregacion, campo) {
    // Valores simulados para demostrar la interpretación
    const semilla = campo.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    switch (agregacion) {
      case 'suma':     return (semilla * 137) % 1000000;
      case 'promedio': return ((semilla * 31) % 10000) / 100;
      case 'maximo':   return (semilla * 17) % 100000;
      case 'minimo':   return (semilla * 3)  % 1000;
      case 'contar':   return (semilla * 7)  % 500;
      default:         return 0;
    }
  }

  _evaluarCondicion(valorMetrica, op, valorUmbral) {
    const a = parseFloat(valorMetrica);
    const b = parseFloat(valorUmbral);
    if (isNaN(a) || isNaN(b)) {
      return String(valorMetrica) === String(valorUmbral);
    }
    switch (op) {
      case '==': return a === b;
      case '!=': return a !== b;
      case '>':  return a > b;
      case '<':  return a < b;
      case '>=': return a >= b;
      case '<=': return a <= b;
      default:   return false;
    }
  }

  _mostrarResumen() {
    console.log('\n' + '═'.repeat(50));
    console.log('  RESUMEN DEL TABLERO');
    console.log('═'.repeat(50));
    console.log(`  Fuentes  : ${this.fuentes.size}`);
    console.log(`  Métricas : ${this.metricas.size}`);
    console.log(`  Gráficos : ${this.graficos.size}`);
    console.log(`  Filtros  : ${this.filtros.length}`);
    console.log(`  Alertas  : ${this.alertas.length}`);
    console.log('═'.repeat(50));
  }
}
