import antlr4 from 'antlr4';
import TableroLexer from './generated/TableroLexer.js';
import TableroParser from './generated/TableroParser.js';
import CustomTableroVisitor from './CustomTableroVisitor.js';
import fs from 'fs';
import readline from 'readline';

const { CharStreams, CommonTokenStream } = antlr4;

// ─── Lectura desde consola (si no hay input.txt) ─────────────────────────────
function leerCadena() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(resolve => {
    console.log('Ingresá el código fuente (finalizá con una línea que contenga solo "FIN"):');
    let lineas = [];
    rl.on('line', linea => {
      if (linea.trim() === 'FIN') { rl.close(); resolve(lineas.join('\n')); }
      else lineas.push(linea);
    });
  });
}

// ─── Clase para capturar errores del lexer/parser ────────────────────────────
class ErrorListener extends antlr4.error.ErrorListener {
  constructor() {
    super();
    this.errores = [];
  }
  syntaxError(recognizer, offendingSymbol, line, column, msg) {
    this.errores.push({ line, column, msg });
  }
}

// ─── Función para imprimir la tabla de lexemas-tokens ────────────────────────
function imprimirTablaTokens(tokens, parser) {
  console.log('\n┌─────────────────────────────────────────────────────────────────┐');
  console.log('│                    TABLA DE LEXEMAS - TOKENS                    │');
  console.log('├────────────────────────┬──────────────┬────────────┬────────────┤');
  console.log('│ Lexema                 │ Token        │ Línea      │ Columna    │');
  console.log('├────────────────────────┼──────────────┼────────────┼────────────┤');

  for (const tok of tokens) {
    if (tok.type === -1) continue;
    const lexema  = String(tok.text ?? '').padEnd(22).substring(0, 22);
    const symName = parser.symbolicNames?.[tok.type] ?? null;
    const litName = parser.literalNames?.[tok.type] ?? null;
    const nombre  = String(symName || litName || `TOKEN_${tok.type}`).padEnd(12).substring(0, 12);
    const linea   = String(tok.line).padEnd(10);
    const columna = String(tok.column).padEnd(10);
    console.log(`│ ${lexema} │ ${nombre} │ ${linea} │ ${columna} │`);
  }
  console.log('└────────────────────────┴──────────────┴────────────┴────────────┘');
}

// ─── Función principal ────────────────────────────────────────────────────────
async function main() {
  // 1. Leer la entrada
  let input;
  const archivoEntrada = process.argv[2] || 'input.txt';
  try {
    input = fs.readFileSync(archivoEntrada, 'utf8');
    console.log(`\n Leyendo archivo: ${archivoEntrada}`);
  } catch {
    input = await leerCadena();
  }

  console.log('\n═══════════════════════════════════════════════════════════════════');
  console.log('           ANALIZADOR DE TABLEROS — ANTLR4 + JavaScript           ');
  console.log('═══════════════════════════════════════════════════════════════════');

  // 2. Análisis léxico — primera pasada para tabla de tokens
  const inputStream1 = CharStreams.fromString(input);
  const lexer1       = new TableroLexer(inputStream1);
  const errorLexer   = new ErrorListener();
  lexer1.removeErrorListeners();
  lexer1.addErrorListener(errorLexer);
  const tokenStream1 = new CommonTokenStream(lexer1);
  tokenStream1.fill();
  const todosTokens  = tokenStream1.tokens.filter(t => t.channel === 0);

  // 3. Análisis sintáctico — segunda pasada limpia
  const inputStream2 = CharStreams.fromString(input);
  const lexer2       = new TableroLexer(inputStream2);
  const tokenStream2 = new CommonTokenStream(lexer2);
  const parser       = new TableroParser(tokenStream2);
  const errorParser  = new ErrorListener();
  parser.removeErrorListeners();
  parser.addErrorListener(errorParser);

  // 4. Imprimir tabla (usamos parser para nombres simbólicos)
  imprimirTablaTokens(todosTokens, parser);

  // 5. Errores léxicos
  if (errorLexer.errores.length > 0) {
    console.log('\n ERRORES LÉXICOS:');
    for (const e of errorLexer.errores) {
      console.log(`   Línea ${e.line}, columna ${e.column}: ${e.msg}`);
    }
    console.log('\nAnálisis interrumpido por errores léxicos.');
    return;
  }

  // 6. Parsear
  const tree = parser.programa();

  // 7. Resultado del análisis sintáctico
  if (errorParser.errores.length > 0) {
    console.log('\n ERRORES SINTÁCTICOS:');
    for (const e of errorParser.errores) {
      console.log(`   Línea ${e.line}, columna ${e.column}: ${e.msg}`);
    }
    console.log('\n La entrada contiene errores. No se puede interpretar.');
    return;
  }

  console.log('\n ANÁLISIS LÉXICO Y SINTÁCTICO: entrada válida.');

  // 8. Árbol de análisis sintáctico (formato texto)
  const arbolTexto = tree.toStringTree(parser.ruleNames);
  console.log('\n─── ÁRBOL DE ANÁLISIS SINTÁCTICO ───────────────────────────────────');
  console.log(arbolTexto);

  // 9. Interpretación (Visitor)
  console.log('\n─── INTERPRETACIÓN ──────────────────────────────────────────────────');
  const visitor = new CustomTableroVisitor();
  visitor.visit(tree);
}

main().catch(err => {
  console.error('Error inesperado:', err);
  process.exit(1);
});