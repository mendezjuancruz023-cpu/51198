// Generated from Tablero.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import TableroListener from './TableroListener.js';
import TableroVisitor from './TableroVisitor.js';

const serializedATN = [4,1,43,116,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,
2,13,7,13,1,0,1,0,1,0,1,0,5,0,33,8,0,10,0,12,0,36,9,0,1,0,1,0,1,0,1,1,1,
1,1,1,1,1,1,1,3,1,46,8,1,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,3,1,3,1,4,1,4,
1,4,1,4,1,4,1,4,1,4,1,4,1,4,1,5,1,5,1,6,1,6,1,6,5,6,72,8,6,10,6,12,6,75,
9,6,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,8,1,8,1,9,1,9,
1,9,1,9,1,9,1,9,1,10,1,10,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,
12,1,12,1,12,3,12,112,8,12,1,13,1,13,1,13,0,0,14,0,2,4,6,8,10,12,14,16,18,
20,22,24,26,0,5,1,0,8,10,1,0,15,19,1,0,23,26,1,0,28,33,1,0,37,38,109,0,28,
1,0,0,0,2,45,1,0,0,0,4,47,1,0,0,0,6,55,1,0,0,0,8,57,1,0,0,0,10,66,1,0,0,
0,12,68,1,0,0,0,14,76,1,0,0,0,16,89,1,0,0,0,18,91,1,0,0,0,20,97,1,0,0,0,
22,99,1,0,0,0,24,111,1,0,0,0,26,113,1,0,0,0,28,29,5,1,0,0,29,30,5,39,0,0,
30,34,5,2,0,0,31,33,3,2,1,0,32,31,1,0,0,0,33,36,1,0,0,0,34,32,1,0,0,0,34,
35,1,0,0,0,35,37,1,0,0,0,36,34,1,0,0,0,37,38,5,3,0,0,38,39,5,0,0,1,39,1,
1,0,0,0,40,46,3,4,2,0,41,46,3,8,4,0,42,46,3,14,7,0,43,46,3,18,9,0,44,46,
3,22,11,0,45,40,1,0,0,0,45,41,1,0,0,0,45,42,1,0,0,0,45,43,1,0,0,0,45,44,
1,0,0,0,46,3,1,0,0,0,47,48,5,4,0,0,48,49,5,39,0,0,49,50,5,5,0,0,50,51,3,
6,3,0,51,52,5,6,0,0,52,53,5,40,0,0,53,54,5,7,0,0,54,5,1,0,0,0,55,56,7,0,
0,0,56,7,1,0,0,0,57,58,5,11,0,0,58,59,5,39,0,0,59,60,5,12,0,0,60,61,3,10,
5,0,61,62,5,13,0,0,62,63,3,12,6,0,63,64,5,14,0,0,64,65,5,7,0,0,65,9,1,0,
0,0,66,67,7,1,0,0,67,11,1,0,0,0,68,73,5,39,0,0,69,70,5,20,0,0,70,72,5,39,
0,0,71,69,1,0,0,0,72,75,1,0,0,0,73,71,1,0,0,0,73,74,1,0,0,0,74,13,1,0,0,
0,75,73,1,0,0,0,76,77,5,21,0,0,77,78,5,39,0,0,78,79,5,2,0,0,79,80,5,5,0,
0,80,81,5,12,0,0,81,82,3,16,8,0,82,83,5,7,0,0,83,84,5,22,0,0,84,85,5,12,
0,0,85,86,5,39,0,0,86,87,5,7,0,0,87,88,5,3,0,0,88,15,1,0,0,0,89,90,7,2,0,
0,90,17,1,0,0,0,91,92,5,27,0,0,92,93,3,12,6,0,93,94,3,20,10,0,94,95,3,24,
12,0,95,96,5,7,0,0,96,19,1,0,0,0,97,98,7,3,0,0,98,21,1,0,0,0,99,100,5,34,
0,0,100,101,5,35,0,0,101,102,5,39,0,0,102,103,3,20,10,0,103,104,3,24,12,
0,104,105,5,36,0,0,105,106,5,40,0,0,106,107,5,7,0,0,107,23,1,0,0,0,108,112,
5,40,0,0,109,112,5,41,0,0,110,112,3,26,13,0,111,108,1,0,0,0,111,109,1,0,
0,0,111,110,1,0,0,0,112,25,1,0,0,0,113,114,7,4,0,0,114,27,1,0,0,0,4,34,45,
73,111];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class TableroParser extends antlr4.Parser {

    static grammarFileName = "Tablero.g4";
    static literalNames = [ null, "'tablero'", "'{'", "'}'", "'fuente'", 
                            "'tipo'", "'ruta'", "';'", "'csv'", "'api'", 
                            "'json'", "'metrica'", "'='", "'('", "')'", 
                            "'suma'", "'promedio'", "'maximo'", "'minimo'", 
                            "'contar'", "'.'", "'grafico'", "'usar'", "'barras'", 
                            "'lineas'", "'torta'", "'tabla'", "'filtro'", 
                            "'=='", "'!='", "'>'", "'<'", "'>='", "'<='", 
                            "'alerta'", "'si'", "'entonces'", "'verdadero'", 
                            "'falso'" ];
    static symbolicNames = [ null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, "IDENTIFICADOR", 
                             "CADENA", "NUMERO", "WS", "COMMENT" ];
    static ruleNames = [ "programa", "elemento", "fuente", "tipo_fuente", 
                         "metrica", "agregacion", "campo", "grafico", "tipo_grafico", 
                         "filtro", "operador", "alerta", "valor", "booleano" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = TableroParser.ruleNames;
        this.literalNames = TableroParser.literalNames;
        this.symbolicNames = TableroParser.symbolicNames;
    }



	programa() {
	    let localctx = new ProgramaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, TableroParser.RULE_programa);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 28;
	        this.match(TableroParser.T__0);
	        this.state = 29;
	        this.match(TableroParser.IDENTIFICADOR);
	        this.state = 30;
	        this.match(TableroParser.T__1);
	        this.state = 34;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(((((_la - 4)) & ~0x1f) === 0 && ((1 << (_la - 4)) & 1082261633) !== 0)) {
	            this.state = 31;
	            this.elemento();
	            this.state = 36;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 37;
	        this.match(TableroParser.T__2);
	        this.state = 38;
	        this.match(TableroParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	elemento() {
	    let localctx = new ElementoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, TableroParser.RULE_elemento);
	    try {
	        this.state = 45;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 4:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 40;
	            this.fuente();
	            break;
	        case 11:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 41;
	            this.metrica();
	            break;
	        case 21:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 42;
	            this.grafico();
	            break;
	        case 27:
	            this.enterOuterAlt(localctx, 4);
	            this.state = 43;
	            this.filtro();
	            break;
	        case 34:
	            this.enterOuterAlt(localctx, 5);
	            this.state = 44;
	            this.alerta();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	fuente() {
	    let localctx = new FuenteContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, TableroParser.RULE_fuente);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 47;
	        this.match(TableroParser.T__3);
	        this.state = 48;
	        this.match(TableroParser.IDENTIFICADOR);
	        this.state = 49;
	        this.match(TableroParser.T__4);
	        this.state = 50;
	        this.tipo_fuente();
	        this.state = 51;
	        this.match(TableroParser.T__5);
	        this.state = 52;
	        this.match(TableroParser.CADENA);
	        this.state = 53;
	        this.match(TableroParser.T__6);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	tipo_fuente() {
	    let localctx = new Tipo_fuenteContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, TableroParser.RULE_tipo_fuente);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 55;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 1792) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	metrica() {
	    let localctx = new MetricaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, TableroParser.RULE_metrica);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 57;
	        this.match(TableroParser.T__10);
	        this.state = 58;
	        this.match(TableroParser.IDENTIFICADOR);
	        this.state = 59;
	        this.match(TableroParser.T__11);
	        this.state = 60;
	        this.agregacion();
	        this.state = 61;
	        this.match(TableroParser.T__12);
	        this.state = 62;
	        this.campo();
	        this.state = 63;
	        this.match(TableroParser.T__13);
	        this.state = 64;
	        this.match(TableroParser.T__6);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	agregacion() {
	    let localctx = new AgregacionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, TableroParser.RULE_agregacion);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 66;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 1015808) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	campo() {
	    let localctx = new CampoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, TableroParser.RULE_campo);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 68;
	        this.match(TableroParser.IDENTIFICADOR);
	        this.state = 73;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===20) {
	            this.state = 69;
	            this.match(TableroParser.T__19);
	            this.state = 70;
	            this.match(TableroParser.IDENTIFICADOR);
	            this.state = 75;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	grafico() {
	    let localctx = new GraficoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, TableroParser.RULE_grafico);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 76;
	        this.match(TableroParser.T__20);
	        this.state = 77;
	        this.match(TableroParser.IDENTIFICADOR);
	        this.state = 78;
	        this.match(TableroParser.T__1);
	        this.state = 79;
	        this.match(TableroParser.T__4);
	        this.state = 80;
	        this.match(TableroParser.T__11);
	        this.state = 81;
	        this.tipo_grafico();
	        this.state = 82;
	        this.match(TableroParser.T__6);
	        this.state = 83;
	        this.match(TableroParser.T__21);
	        this.state = 84;
	        this.match(TableroParser.T__11);
	        this.state = 85;
	        this.match(TableroParser.IDENTIFICADOR);
	        this.state = 86;
	        this.match(TableroParser.T__6);
	        this.state = 87;
	        this.match(TableroParser.T__2);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	tipo_grafico() {
	    let localctx = new Tipo_graficoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 16, TableroParser.RULE_tipo_grafico);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 89;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 125829120) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	filtro() {
	    let localctx = new FiltroContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 18, TableroParser.RULE_filtro);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 91;
	        this.match(TableroParser.T__26);
	        this.state = 92;
	        this.campo();
	        this.state = 93;
	        this.operador();
	        this.state = 94;
	        this.valor();
	        this.state = 95;
	        this.match(TableroParser.T__6);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	operador() {
	    let localctx = new OperadorContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 20, TableroParser.RULE_operador);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 97;
	        _la = this._input.LA(1);
	        if(!(((((_la - 28)) & ~0x1f) === 0 && ((1 << (_la - 28)) & 63) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	alerta() {
	    let localctx = new AlertaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 22, TableroParser.RULE_alerta);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 99;
	        this.match(TableroParser.T__33);
	        this.state = 100;
	        this.match(TableroParser.T__34);
	        this.state = 101;
	        this.match(TableroParser.IDENTIFICADOR);
	        this.state = 102;
	        this.operador();
	        this.state = 103;
	        this.valor();
	        this.state = 104;
	        this.match(TableroParser.T__35);
	        this.state = 105;
	        this.match(TableroParser.CADENA);
	        this.state = 106;
	        this.match(TableroParser.T__6);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	valor() {
	    let localctx = new ValorContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 24, TableroParser.RULE_valor);
	    try {
	        this.state = 111;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 40:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 108;
	            this.match(TableroParser.CADENA);
	            break;
	        case 41:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 109;
	            this.match(TableroParser.NUMERO);
	            break;
	        case 37:
	        case 38:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 110;
	            this.booleano();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	booleano() {
	    let localctx = new BooleanoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 26, TableroParser.RULE_booleano);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 113;
	        _la = this._input.LA(1);
	        if(!(_la===37 || _la===38)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

TableroParser.EOF = antlr4.Token.EOF;
TableroParser.T__0 = 1;
TableroParser.T__1 = 2;
TableroParser.T__2 = 3;
TableroParser.T__3 = 4;
TableroParser.T__4 = 5;
TableroParser.T__5 = 6;
TableroParser.T__6 = 7;
TableroParser.T__7 = 8;
TableroParser.T__8 = 9;
TableroParser.T__9 = 10;
TableroParser.T__10 = 11;
TableroParser.T__11 = 12;
TableroParser.T__12 = 13;
TableroParser.T__13 = 14;
TableroParser.T__14 = 15;
TableroParser.T__15 = 16;
TableroParser.T__16 = 17;
TableroParser.T__17 = 18;
TableroParser.T__18 = 19;
TableroParser.T__19 = 20;
TableroParser.T__20 = 21;
TableroParser.T__21 = 22;
TableroParser.T__22 = 23;
TableroParser.T__23 = 24;
TableroParser.T__24 = 25;
TableroParser.T__25 = 26;
TableroParser.T__26 = 27;
TableroParser.T__27 = 28;
TableroParser.T__28 = 29;
TableroParser.T__29 = 30;
TableroParser.T__30 = 31;
TableroParser.T__31 = 32;
TableroParser.T__32 = 33;
TableroParser.T__33 = 34;
TableroParser.T__34 = 35;
TableroParser.T__35 = 36;
TableroParser.T__36 = 37;
TableroParser.T__37 = 38;
TableroParser.IDENTIFICADOR = 39;
TableroParser.CADENA = 40;
TableroParser.NUMERO = 41;
TableroParser.WS = 42;
TableroParser.COMMENT = 43;

TableroParser.RULE_programa = 0;
TableroParser.RULE_elemento = 1;
TableroParser.RULE_fuente = 2;
TableroParser.RULE_tipo_fuente = 3;
TableroParser.RULE_metrica = 4;
TableroParser.RULE_agregacion = 5;
TableroParser.RULE_campo = 6;
TableroParser.RULE_grafico = 7;
TableroParser.RULE_tipo_grafico = 8;
TableroParser.RULE_filtro = 9;
TableroParser.RULE_operador = 10;
TableroParser.RULE_alerta = 11;
TableroParser.RULE_valor = 12;
TableroParser.RULE_booleano = 13;

class ProgramaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_programa;
    }

	IDENTIFICADOR() {
	    return this.getToken(TableroParser.IDENTIFICADOR, 0);
	};

	EOF() {
	    return this.getToken(TableroParser.EOF, 0);
	};

	elemento = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ElementoContext);
	    } else {
	        return this.getTypedRuleContext(ElementoContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterPrograma(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitPrograma(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitPrograma(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ElementoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_elemento;
    }

	fuente() {
	    return this.getTypedRuleContext(FuenteContext,0);
	};

	metrica() {
	    return this.getTypedRuleContext(MetricaContext,0);
	};

	grafico() {
	    return this.getTypedRuleContext(GraficoContext,0);
	};

	filtro() {
	    return this.getTypedRuleContext(FiltroContext,0);
	};

	alerta() {
	    return this.getTypedRuleContext(AlertaContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterElemento(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitElemento(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitElemento(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class FuenteContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_fuente;
    }

	IDENTIFICADOR() {
	    return this.getToken(TableroParser.IDENTIFICADOR, 0);
	};

	tipo_fuente() {
	    return this.getTypedRuleContext(Tipo_fuenteContext,0);
	};

	CADENA() {
	    return this.getToken(TableroParser.CADENA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterFuente(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitFuente(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitFuente(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Tipo_fuenteContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_tipo_fuente;
    }


	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterTipo_fuente(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitTipo_fuente(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitTipo_fuente(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class MetricaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_metrica;
    }

	IDENTIFICADOR() {
	    return this.getToken(TableroParser.IDENTIFICADOR, 0);
	};

	agregacion() {
	    return this.getTypedRuleContext(AgregacionContext,0);
	};

	campo() {
	    return this.getTypedRuleContext(CampoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterMetrica(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitMetrica(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitMetrica(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AgregacionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_agregacion;
    }


	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterAgregacion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitAgregacion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitAgregacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CampoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_campo;
    }

	IDENTIFICADOR = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(TableroParser.IDENTIFICADOR);
	    } else {
	        return this.getToken(TableroParser.IDENTIFICADOR, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterCampo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitCampo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitCampo(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class GraficoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_grafico;
    }

	IDENTIFICADOR = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(TableroParser.IDENTIFICADOR);
	    } else {
	        return this.getToken(TableroParser.IDENTIFICADOR, i);
	    }
	};


	tipo_grafico() {
	    return this.getTypedRuleContext(Tipo_graficoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterGrafico(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitGrafico(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitGrafico(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Tipo_graficoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_tipo_grafico;
    }


	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterTipo_grafico(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitTipo_grafico(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitTipo_grafico(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class FiltroContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_filtro;
    }

	campo() {
	    return this.getTypedRuleContext(CampoContext,0);
	};

	operador() {
	    return this.getTypedRuleContext(OperadorContext,0);
	};

	valor() {
	    return this.getTypedRuleContext(ValorContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterFiltro(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitFiltro(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitFiltro(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class OperadorContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_operador;
    }


	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterOperador(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitOperador(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitOperador(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AlertaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_alerta;
    }

	IDENTIFICADOR() {
	    return this.getToken(TableroParser.IDENTIFICADOR, 0);
	};

	operador() {
	    return this.getTypedRuleContext(OperadorContext,0);
	};

	valor() {
	    return this.getTypedRuleContext(ValorContext,0);
	};

	CADENA() {
	    return this.getToken(TableroParser.CADENA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterAlerta(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitAlerta(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitAlerta(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ValorContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_valor;
    }

	CADENA() {
	    return this.getToken(TableroParser.CADENA, 0);
	};

	NUMERO() {
	    return this.getToken(TableroParser.NUMERO, 0);
	};

	booleano() {
	    return this.getTypedRuleContext(BooleanoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterValor(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitValor(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitValor(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class BooleanoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = TableroParser.RULE_booleano;
    }


	enterRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.enterBooleano(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof TableroListener ) {
	        listener.exitBooleano(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof TableroVisitor ) {
	        return visitor.visitBooleano(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




TableroParser.ProgramaContext = ProgramaContext; 
TableroParser.ElementoContext = ElementoContext; 
TableroParser.FuenteContext = FuenteContext; 
TableroParser.Tipo_fuenteContext = Tipo_fuenteContext; 
TableroParser.MetricaContext = MetricaContext; 
TableroParser.AgregacionContext = AgregacionContext; 
TableroParser.CampoContext = CampoContext; 
TableroParser.GraficoContext = GraficoContext; 
TableroParser.Tipo_graficoContext = Tipo_graficoContext; 
TableroParser.FiltroContext = FiltroContext; 
TableroParser.OperadorContext = OperadorContext; 
TableroParser.AlertaContext = AlertaContext; 
TableroParser.ValorContext = ValorContext; 
TableroParser.BooleanoContext = BooleanoContext; 
