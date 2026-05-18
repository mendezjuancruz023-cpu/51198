# Analizador de Tableros — ANTLR4 + JavaScript

**Tarea:** Construcción de un Analizador con ANTLR4 y JavaScript  
**Tema:** 39568_29  
**Materia:** Sintaxis y Semántica de Lenguajes de Programación — FRM UTN

---

## Requisitos previos

- Java 1.8 o superior
- Node.js 16 o superior
- El archivo `antlr-4.13.2-complete.jar` debe estar en la raíz del proyecto

---
## Identificación

Nombre Juan Cruz Mendez
Legajo 51198

## Instalación

```bash
npm install
```

---

## Generación del Lexer y Parser

Ejecutar este comando desde la raíz del proyecto:

```bash
java -jar antlr-4.13.2-complete.jar -Dlanguage=JavaScript -visitor -listener -o generated Tablero.g4
```

Esto genera la carpeta `generated/` con los archivos `TableroLexer.js`, `TableroParser.js`, `TableroListener.js` y `TableroVisitor.js`.

---

## Ejecución

### Con un archivo específico

```bash
node index.js ejemplos/correcto1.txt
node index.js ejemplos/correcto2.txt
node index.js ejemplos/error1.txt
node index.js ejemplos/error2.txt
```

---

## Ejemplo de ejecución con `correcto1.txt`

Contenido del archivo:

```
tablero Ventas {
  fuente ventas tipo csv ruta "datos/ventas.csv";
  metrica total = suma(importe);
  grafico barrasMensuales { tipo = barras; usar = total; }
  filtro region == "Cuyo";
  alerta si total > 100000 entonces "Meta mensual superada";
}
```

Comando:

```bash
node index.js ejemplos/correcto1.txt
```

Salida esperada:
- Tabla de lexemas y tokens reconocidos
- Confirmación de entrada válida
- Árbol de análisis sintáctico en formato texto
- Interpretación del tablero con fuentes, métricas, gráficos, filtros y alertas
