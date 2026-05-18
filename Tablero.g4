grammar Tablero;

// ─── REGLA INICIAL (axioma) ───────────────────────────────────────────────────
programa
    : 'tablero' IDENTIFICADOR '{' elemento* '}' EOF
    ;

elemento
    : fuente
    | metrica
    | grafico
    | filtro
    | alerta
    ;

// ─── FUENTE ───────────────────────────────────────────────────────────────────
fuente
    : 'fuente' IDENTIFICADOR 'tipo' tipo_fuente 'ruta' CADENA ';'
    ;

tipo_fuente
    : 'csv'
    | 'api'
    | 'json'
    ;

// ─── MÉTRICA ──────────────────────────────────────────────────────────────────
metrica
    : 'metrica' IDENTIFICADOR '=' agregacion '(' campo ')' ';'
    ;

agregacion
    : 'suma'
    | 'promedio'
    | 'maximo'
    | 'minimo'
    | 'contar'
    ;

campo
    : IDENTIFICADOR ('.' IDENTIFICADOR)*
    ;

// ─── GRÁFICO ──────────────────────────────────────────────────────────────────
grafico
    : 'grafico' IDENTIFICADOR '{' 'tipo' '=' tipo_grafico ';' 'usar' '=' IDENTIFICADOR ';' '}'
    ;

tipo_grafico
    : 'barras'
    | 'lineas'
    | 'torta'
    | 'tabla'
    ;

// ─── FILTRO ───────────────────────────────────────────────────────────────────
filtro
    : 'filtro' campo operador valor ';'
    ;

operador
    : '=='
    | '!='
    | '>'
    | '<'
    | '>='
    | '<='
    ;

// ─── ALERTA ───────────────────────────────────────────────────────────────────
alerta
    : 'alerta' 'si' IDENTIFICADOR operador valor 'entonces' CADENA ';'
    ;

// ─── VALOR ────────────────────────────────────────────────────────────────────
valor
    : CADENA
    | NUMERO
    | booleano
    ;

booleano
    : 'verdadero'
    | 'falso'
    ;

// ═══════════════════════════════════════════════════════════════════════════════
// REGLAS LÉXICAS
// ═══════════════════════════════════════════════════════════════════════════════

IDENTIFICADOR
    : LETRA (LETRA | DIGITO | '_')*
    ;

CADENA
    : '"' CARACTER* '"'
    ;

NUMERO
    : DIGITO+ ('.' DIGITO+)?
    ;

// ─── Fragmentos ───────────────────────────────────────────────────────────────
fragment LETRA    : [a-zA-Z] ;
fragment DIGITO   : [0-9] ;
fragment CARACTER : ~["\r\n] ;

// ─── Ignorados ────────────────────────────────────────────────────────────────
WS      : [ \t\r\n]+ -> skip ;
COMMENT : '//' ~[\r\n]* -> skip ;
