(function () {
    // Todas las coordenadas están en píxeles de la imagen original (1597 x 985).
    var ANCHO = 1597, ALTO = 985;

    // ---------- Datos del dibujo ----------

    // Estrellas del fondo que titilan: [x, y, tamaño]
    var ESTRELLAS = [[1376,112,4.6],[232,130,4.2],[137,372,3.5],[1430,263,3.5],[1227,66,2.9],[119,206,2.8],[179,38,2.8],[1523,313,2.7],[1288,160,2.7],[459,55,2.7],[288,359,2.6],[66,65,2.6],[68,315,2.6],[1213,329,2.5],[371,90,2.5],[1395,451,2.5],[330,243,2.5],[1297,249,2.4],[435,321,2.4],[1524,104,2.4],[783,17,2.4],[94,469,2.4],[999,278,2.4],[246,507,2.3],[1322,376,2.3],[903,171,2.3],[572,146,2.3],[194,270,2.3],[1479,396,2.2],[1469,149,2.2],[1184,184,2.2],[1140,16,2.2],[744,469,2.2],[665,672,2.2],[1319,511,2.2],[1056,510,2.2],[821,247,2.2],[628,410,2.2],[698,90,2.1],[578,312,2.1],[1503,16,2.1],[1435,37,2.1],[759,715,2.1],[671,212,2.1],[986,588,2.1],[648,14,2.1],[308,54,2.1],[1230,514,2.1],[1164,104,2.1],[524,535,2.1],[1293,632,2.0],[1135,629,1.9],[810,135,1.9],[606,70,1.9],[1053,683,1.9],[1050,208,1.9],[897,361,1.9],[466,495,1.9],[420,785,1.9],[1548,16,1.9],[1226,234,1.9],[1122,274,1.9],[1551,174,1.8],[1406,359,1.8],[1236,419,1.8],[703,145,1.8],[268,207,1.8],[1110,151,1.8],[944,663,1.8],[843,630,1.8],[720,280,1.8],[572,610,1.8],[438,434,1.8],[408,666,1.8],[192,431,1.8],[367,16,1.8],[269,601,1.8]];

    // Ventanas de las casas: [x, y, ancho, alto]
    var VENTANAS = [[219, 937, 38, 40], [360, 938, 33, 38], [622, 957, 66, 28], [1201, 925, 38, 42], [1326, 925, 38, 42]];

    // Líneas: [segundo de inicio, duración, grosor del pincel, puntos].
    // Un punto con un 1 al final es una estrella: destella cuando la línea llega.
    var LINEAS = [
        // Ella
        [0, 3, 34, [[540,135,1],[500,145],[470,168],[450,198,1],[432,245],[423,300],[419,350,1],[410,395],[395,435],[380,475],[354,498,1],[342,540],[341,609,1],[350,655],[357,680]]],
        [0, 3, 34, [[540,135],[590,142],[628,173,1],[648,220],[655,290,1],[648,350],[632,411,1],[637,440],[644,464,1],[680,472],[713,483,1],[735,540],[750,608,1],[750,660],[753,722]]],
        [1.3, 2, 30, [[419,350],[430,400],[429,460,1],[413,520],[413,560],[425,600],[450,632,1],[459,660],[456,695]]],
        [1.9, .6, 30, [[429,460],[380,475]]],
        [1.5, 2.3, 30, [[632,411],[616,457],[614,530],[600,585],[578,620,1],[677,618,1],[668,665],[657,725]]],
        [1.9, .4, 30, [[616,457],[644,464]]],
        [2.9, .6, 30, [[578,620],[565,660],[565,695]]],
        [2, 1, 28, [[500,215],[485,260],[473,340]]],
        [2.2, 1, 28, [[540,265],[525,320],[505,385]]],
        [2.3, 1.2, 28, [[482,395],[465,450],[450,500],[445,560],[450,632]]],
        [2.4, 1.9, 28, [[570,350],[555,410],[530,460],[513,530],[518,600],[530,660],[517,725,1]]],
        [2.5, 1.2, 28, [[610,375],[592,460],[570,530],[570,580],[578,620]]],

        // Él
        [4.2, 1.6, 34, [[947,65,1],[900,80],[871,105,1],[864,160],[872,205],[899,250,1],[925,275],[952,283,1]]],
        [4.2, 1.6, 34, [[947,65],[990,80],[1018,100,1],[1033,155],[1030,205],[1008,248,1],[980,270],[952,283]]],
        [5, .7, 28, [[871,105],[855,150],[838,172],[850,190],[865,185]]],
        [5, .5, 28, [[1018,100],[1048,153,1],[1035,155]]],
        [5.3, .4, 28, [[1033,180],[1045,200,1],[1032,215]]],
        [5.5, 1.6, 34, [[899,250],[899,265],[883,290,1],[830,312],[786,333,1],[755,380],[735,440],[713,483]]],
        [5.5, 1.6, 34, [[1008,248],[1010,265],[1028,288,1],[1075,300],[1118,321,1],[1140,370],[1155,422]]],
        [6, 1, 26, [[883,290],[884,350],[926,332,1],[953,362,1],[953,405]]],
        [6, 1, 26, [[1028,288],[1024,349],[982,332,1],[953,362]]],
        [6.2, .6, 26, [[897,265],[905,290],[926,332]]],
        [6.2, .6, 26, [[1010,270],[1005,295],[982,332]]],
        // Agujeros de la máscara
        [6.4, .5, 42, [[900,97],[995,97]]],
        [6.6, .6, 44, [[880,130],[1020,130]]],
        [6.8, .5, 28, [[884,145],[888,210]]],
        [6.8, .5, 28, [[1016,145],[1010,210]]],
        [7, .6, 44, [[895,208],[1010,208]]],
        [7.2, .6, 46, [[905,243],[995,243]]],
        [6.9, 1.1, 32, [[750,608],[805,635,1],[855,665]]],

        // Mano y ramo
        [8.4, 1, 30, [[877,581],[860,600],[852,630],[855,665],[888,652,1],[927,638,1],[955,628,1]]],
        [8.4, 1, 30, [[877,581],[900,570],[925,560,1],[940,570],[950,590],[957,610],[955,628]]],
        [9.2, .5, 24, [[927,638],[955,695]]],
        [9.2, .5, 24, [[940,640],[970,690]]],
        [9.2, .5, 24, [[955,628],[985,680]]],
        [8.8, 1, 30, [[877,581],[838,560],[800,537,1],[846,512],[893,485],[927,470,1],[927,500],[925,560]]],

        // Calendario
        [11, 1.7, 34, [[997,407,1],[1055,418],[1160,442,1],[1212,455,1],[1195,518,1],[1169,636,1]]],
        [11, 1.7, 34, [[997,407],[984,471,1],[958,593],[988,598,1],[1115,626,1],[1169,636]]],
        [11.8, .7, 26, [[984,471],[1195,518]]],
        [12.4, 1, 54, [[1018,445],[1180,485]]],
        [13.3, .5, 44, [[1030,525],[1055,512],[1040,582]]],
        [13.7, .7, 42, [[1085,525],[1115,515],[1125,535],[1110,555],[1120,580],[1100,595],[1078,580]]]
    ];

    // Círculos que se abren (ojos y flores): [inicio, duración, x, y, radio]
    var CIRCULOS = [
        [7.7, .5, 915, 169, 24], [7.7, .5, 980, 168, 24],
        [9.5, .7, 825, 482, 38], [9.65, .7, 875, 460, 38], [9.8, .7, 785, 497, 34],
        [9.9, .7, 797, 452, 32], [10, .7, 828, 420, 36], [10.15, .7, 887, 420, 36],
        [10.2, .6, 808, 518, 22], [10.3, .6, 765, 460, 24], [10.4, .6, 783, 415, 24],
        [10.4, .6, 850, 390, 24], [10.5, .6, 918, 440, 26]
    ];

    var VELOCIDAD = 3;      // 1 = tiempos tal como están escritos arriba; 3 = tres veces más rápido
    var FIN_TRAZO = 14.4;   // aquí se completan los detalles que el pincel no cubrió
    var FIN = 15.2;         // aquí se ilumina el texto

    // ---------- Elementos ----------

    var contenedor = document.querySelector('.container');
    var boton = document.querySelector('#btn-play');
    var progreso = document.querySelector('#progreso');
    var musica = document.querySelector('#bg-music');
    var textos = document.querySelectorAll('#first-text');
    var lienzoDibujo = document.querySelector('#constelacion');
    var lienzoCielo = document.querySelector('#cielo');
    var dibujo = lienzoDibujo.getContext('2d');
    var cielo = lienzoCielo.getContext('2d');
    var lienzoMascara = document.createElement('canvas');
    lienzoMascara.width = ANCHO;
    lienzoMascara.height = ALTO;
    var mascara = lienzoMascara.getContext('2d');
    mascara.lineCap = mascara.lineJoin = 'round';

    var capa = new Image();
    capa.src = 'img/constelacion.webp';

    var menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var activo = false;     // suena la canción
    var tiempo = 0;         // segundos de animación transcurridos
    var completo = false;
    var destellos = [];     // {x, y, edad}
    var puntas = [];        // extremos de las líneas que se están trazando

    // Longitudes acumuladas de cada línea, para avanzar a velocidad constante
    var lineas = LINEAS.map(function (l) {
        var largos = [0];
        for (var i = 1; i < l[3].length; i++) {
            largos.push(largos[i - 1] + Math.hypot(l[3][i][0] - l[3][i - 1][0], l[3][i][1] - l[3][i - 1][1]));
        }
        return { inicio: l[0], duracion: l[1], grosor: l[2], puntos: l[3], largos: largos, total: largos[largos.length - 1] };
    });

    function limitar(v) { return Math.max(0, Math.min(1, v)); }

    // Cada halo se pinta una sola vez y luego se copia: es mucho más rápido
    function crearHalo(color) {
        var c = document.createElement('canvas');
        c.width = c.height = 128;
        var x = c.getContext('2d');
        var g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
        [[0, 1], [.12, .6], [.3, .2], [.6, .05], [1, 0]].forEach(function (p) {
            g.addColorStop(p[0], 'rgba(' + color + ',' + p[1] + ')');
        });
        x.fillStyle = g;
        x.fillRect(0, 0, 128, 128);
        return c;
    }
    var HALO_FRIO = crearHalo('215,228,255');
    var HALO_CALIDO = crearHalo('255,244,214');
    var HALO_VENTANA = crearHalo('255,180,60');

    function brillo(lienzo, x, y, radio, alfa, halo) {
        lienzo.globalAlpha = limitar(alfa);
        lienzo.drawImage(halo, x - radio, y - radio, radio * 2, radio * 2);
        lienzo.globalAlpha = 1;
    }

    // ---------- Constelación ----------

    function trazarLinea(l, antes, ahora) {
        var desde = limitar((antes - l.inicio) / l.duracion) * l.total;
        var hasta = limitar((ahora - l.inicio) / l.duracion) * l.total;
        if (ahora < l.inicio || desde >= l.total) return;

        mascara.lineWidth = l.grosor;
        mascara.beginPath();
        for (var i = 1; i < l.puntos.length; i++) {
            var a = l.largos[i - 1], b = l.largos[i];
            if (b < desde || a > hasta) continue;
            var p = l.puntos[i - 1], q = l.puntos[i];
            var t0 = limitar((desde - a) / (b - a)), t1 = limitar((hasta - a) / (b - a));
            var x = p[0] + (q[0] - p[0]) * t1, y = p[1] + (q[1] - p[1]) * t1;
            mascara.moveTo(p[0] + (q[0] - p[0]) * t0, p[1] + (q[1] - p[1]) * t0);
            mascara.lineTo(x, y);
            if (hasta < l.total && hasta >= a && hasta < b) puntas.push([x, y]);
        }
        mascara.stroke();

        l.puntos.forEach(function (p, i) {
            var d = l.largos[i];
            if (p[2] && d <= hasta && (d > desde || (d === 0 && antes <= l.inicio))) {
                circulo(p[0], p[1], 30);
                destellos.push({ x: p[0], y: p[1], edad: 0 });
            }
        });
    }

    function circulo(x, y, r) {
        mascara.beginPath();
        mascara.arc(x, y, r, 0, Math.PI * 2);
        mascara.fill();
    }

    function avanzarDibujo(dt) {
        var antes = tiempo;
        tiempo = menosMovimiento ? FIN : tiempo + dt * VELOCIDAD;
        puntas = [];
        lineas.forEach(function (l) { trazarLinea(l, antes, tiempo); });
        CIRCULOS.forEach(function (c) {
            if (tiempo >= c[0] && antes < c[0] + c[1]) circulo(c[2], c[3], c[4] * limitar((tiempo - c[0]) / c[1]));
        });

        if (tiempo >= FIN_TRAZO) {
            mascara.globalAlpha = tiempo >= FIN ? 1 : .25;
            mascara.fillRect(0, 0, ANCHO, ALTO);
            mascara.globalAlpha = 1;
        }

        dibujo.globalCompositeOperation = 'copy';
        dibujo.drawImage(lienzoMascara, 0, 0);
        dibujo.globalCompositeOperation = 'source-in';
        dibujo.drawImage(capa, 0, 0);
        dibujo.globalCompositeOperation = 'source-over';

        if (tiempo < FIN) {
            puntas.forEach(function (p) { brillo(dibujo, p[0], p[1], 22, .9, HALO_CALIDO); });
            destellos = destellos.filter(function (d) {
                d.edad += dt / .6;
                if (d.edad >= 1) return false;
                brillo(dibujo, d.x, d.y, 35 + 45 * d.edad, 1 - d.edad, HALO_CALIDO);
                return true;
            });
        } else {
            completo = true;
            actualizarBrillo();
        }
    }

    function reiniciarDibujo() {
        reiniciarFuegos();
        tiempo = 0;
        completo = false;
        puntas = [];
        destellos = [];
        mascara.clearRect(0, 0, ANCHO, ALTO);
        dibujo.clearRect(0, 0, ANCHO, ALTO);
    }

    // ---------- Cielo ----------

    var fugaz = null, proximaFugaz = 3;

    function pintarCielo(t, dt) {
        cielo.clearRect(0, 0, ANCHO, ALTO);

        ESTRELLAS.forEach(function (e, i) {
            var pulso = Math.pow(.5 + .5 * Math.sin(t * (.8 + (i % 7) * .25) + i * 2.4), 3);
            if (pulso > .03) brillo(cielo, e[0], e[1], 4 + e[2] * 5, pulso, HALO_FRIO);
        });

        VENTANAS.forEach(function (v, i) {
            var luz = .5 + .25 * Math.sin(t * 1.3 + i * 2) + .25 * Math.sin(t * 3.1 + i * 5);
            cielo.fillStyle = 'rgba(40,18,0,' + (1 - luz) * .3 + ')';
            cielo.fillRect(v[0], v[1], v[2], v[3]);
            brillo(cielo, v[0] + v[2] / 2, v[1] + v[3] / 2, 75, luz * .5, HALO_VENTANA);
        });

        proximaFugaz -= dt;
        if (proximaFugaz <= 0) {
            fugaz = { x: 450 + Math.random() * 600, y: 20 + Math.random() * 150, dir: Math.random() < .5 ? -1 : 1, edad: 0 };
            proximaFugaz = 6 + Math.random() * 7;
        }
        if (fugaz) {
            fugaz.edad += dt;
            var k = fugaz.edad / 1.1;
            if (k >= 1) {
                fugaz = null;
            } else {
                var x = fugaz.x + fugaz.dir * 420 * k, y = fugaz.y + 190 * k;
                var cx = x - fugaz.dir * 130, cy = y - 59;
                var alfa = Math.sin(Math.PI * k);
                var g = cielo.createLinearGradient(x, y, cx, cy);
                g.addColorStop(0, 'rgba(255,255,255,' + alfa + ')');
                g.addColorStop(1, 'rgba(190,210,255,0)');
                cielo.strokeStyle = g;
                cielo.lineWidth = 2.5;
                cielo.beginPath();
                cielo.moveTo(x, y);
                cielo.lineTo(cx, cy);
                cielo.stroke();
                brillo(cielo, x, y, 14, alfa, HALO_FRIO);
            }
        }
    }

    // ---------- Fuegos artificiales ----------
    // Salen de detrás de los techos cuando la constelación está completa y suena la canción.

    // Aniversario: los años se calculan solos a partir de esta fecha (año, mes - 1, día)
    var INICIO = new Date(2020, 11, 8);
    var hoy = new Date();
    var ANIOS = hoy.getFullYear() - INICIO.getFullYear() -
        (hoy < new Date(hoy.getFullYear(), INICIO.getMonth(), INICIO.getDate()) ? 1 : 0);

    // Lo que forman las chispas, en orden. Cada texto es una lista de palabras.
    var MENSAJES = [
        { texto: [String(ANIOS), 'AÑOS'], color: '255,214,140' },
        { figura: 'corazon', texto: [String(ANIOS)], color: '255,150,175' },
        { figura: 'beso', color: '255,205,90' },
        { figura: 'infinito', color: '160,200,255' }
    ];

    var TECHOS = [[310, 860], [722, 875], [1285, 835]];
    var COLORES = ['255,214,140', '255,150,175', '160,200,255', '205,170,255', '255,243,224'];
    var DESTELLO = {};
    var ROJO = '255,60,85';
    COLORES.concat(ROJO, '255,205,90').forEach(function (c) { DESTELLO[c] = crearHalo(c); });

    var lienzoFuegos = document.querySelector('#fuegos');
    var fuegos = lienzoFuegos.getContext('2d');
    var cohetes = [], proximoCohete = 0, lanzados = 0, hayFuegos = false, antesFuegos = 0;

    function azar(a, b) { return a + Math.random() * (b - a); }

    function puntoCorazon(a) {
        return [Math.pow(Math.sin(a), 3), -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16];
    }

    // Convierte líneas de texto en puntos, ajustadas a un ancho y un alto máximos
    function puntosTexto(renglones, ancho, alto) {
        var c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
        c.width = Math.ceil(ancho);
        c.height = Math.ceil(alto);
        var fuente = function (t) { return 'bold ' + t + 'px Arial, Helvetica, sans-serif'; };
        x.font = fuente(100);
        var masAncho = Math.max.apply(null, renglones.map(function (t) { return x.measureText(t).width; }));
        var letra = Math.min(ancho / masAncho * 100, alto / renglones.length / (renglones.length > 1 ? 1.05 : 1.2));
        x.font = fuente(letra);
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        renglones.forEach(function (t, i) {
            x.fillText(t, c.width / 2, c.height / 2 + (i - (renglones.length - 1) / 2) * letra * 1.02 + letra * .08);
        });
        var datos = x.getImageData(0, 0, c.width, c.height).data;
        var paso = Math.max(4, letra * .062), puntos = [];
        for (var py = paso / 2; py < c.height; py += paso) {
            for (var px = paso / 2; px < c.width; px += paso) {
                if (datos[(Math.floor(py) * c.width + Math.floor(px)) * 4 + 3] > 128) {
                    // Un poco de desorden para que parezcan chispas y no una cuadrícula
                    puntos.push([px - c.width / 2 + azar(-.3, .3) * paso, py - c.height / 2 + azar(-.3, .3) * paso]);
                }
            }
        }
        return { puntos: puntos, paso: paso };
    }

    // Emoji 😘 en un círculo de radio 1. El tercer valor de un punto es su color, si es distinto.
    function puntosBeso() {
        var puntos = [], i, j, a, p;
        var cx = .68, cy = .42, tam = .36;   // corazoncito
        for (i = 0; i < 66; i++) {
            a = i / 66 * Math.PI * 2;
            p = [Math.cos(a), Math.sin(a)];
            if (Math.hypot(p[0] - cx, p[1] - cy) > tam * 1.3) puntos.push(p);
        }
        // Ojo abierto
        for (i = 0; i < 10; i++) {
            a = i / 10 * Math.PI * 2;
            puntos.push([-.36 + .07 * Math.cos(a), -.22 + .14 * Math.sin(a)]);
        }
        // Guiño
        for (i = 0; i <= 8; i++) {
            a = Math.PI * (1.1 + .8 * i / 8);
            puntos.push([.36 + .23 * Math.cos(a), -.1 + .2 * Math.sin(a)]);
        }
        // Boca en forma de 3
        for (j = 0; j < 2; j++) {
            for (i = 0; i <= 7; i++) {
                a = Math.PI * (-.6 + 1.1 * i / 7 + (j ? .1 : 0));
                puntos.push([-.1 + .15 * Math.cos(a), .24 + j * .29 + .145 * Math.sin(a)]);
            }
        }
        // Corazón relleno
        for (var hy = -1.2; hy <= 1.3; hy += .25) {
            for (var hx = -1.25; hx <= 1.25; hx += .25) {
                var f = hx * hx + hy * hy - 1;
                if (f * f * f + hx * hx * hy * hy * hy <= 0) puntos.push([cx + hx * tam * .85, cy + hy * tam * .85, ROJO]);
            }
        }
        return puntos;
    }

    // Puntos de un mensaje dentro de un espacio de ancho x alto
    function formarMensaje(m, ancho, alto, vertical) {
        var puntos = [], paso = 9, i, a;
        if (m.figura === 'corazon') {
            var r = Math.min(ancho, alto) / 2;
            for (i = 0; i < 80; i++) {
                a = puntoCorazon(i / 80 * Math.PI * 2);
                puntos.push([a[0] * r, (a[1] - .155) * r]);   // .155 centra el corazón en su espacio
            }
            var dentro = puntosTexto(m.texto, r, r * 1.05);
            // Centra el número según lo que realmente ocupa, no según la línea de texto
            var medio = function (eje) {
                var v = dentro.puntos.map(function (p) { return p[eje]; });
                return (Math.min.apply(null, v) + Math.max.apply(null, v)) / 2;
            };
            var mx = medio(0), my = medio(1);
            dentro.puntos.forEach(function (p) { puntos.push([p[0] - mx, p[1] - my + r * .06]); });
            paso = dentro.paso;
        } else if (m.figura === 'beso') {
            var rb = Math.min(ancho, alto) / 2;
            puntos = puntosBeso().map(function (p) { return [p[0] * rb, p[1] * rb, p[2]]; });
            return { puntos: puntos, paso: paso, punto: Math.max(10, rb * .13) };
        } else if (m.figura === 'infinito') {
            var w = Math.min(ancho / 2, alto * 1.2, 190);
            for (i = 0; i < 110; i++) {
                a = i / 110 * Math.PI * 2;
                var d = 1 + Math.sin(a) * Math.sin(a);
                puntos.push([w * Math.cos(a) / d, w * 1.25 * Math.sin(a) * Math.cos(a) / d]);
            }
        } else {
            return puntosTexto(vertical ? [m.texto.join(' ')] : m.texto, ancho, alto);
        }
        return { puntos: puntos, paso: paso };
    }

    // Cielo libre en vertical: entre la pareja y el texto, en coordenadas del dibujo
    function cieloLibre() {
        var f = lienzoFuegos.getBoundingClientRect(), d = lienzoDibujo.getBoundingClientRect();
        var escala = f.height / ALTO;
        var arriba = (d.top + d.height * .76 - f.top) / escala;
        var abajo = (document.querySelector('.mensaje').getBoundingClientRect().top - f.top) / escala;
        return { centro: (arriba + abajo) / 2, alto: Math.max(90, abajo - arriba) };
    }

    function tocaMensaje(n) { return n % 5 === 3; }

    function lanzarCohete() {
        var n = lanzados++;
        var mensaje = tocaMensaje(n) ? MENSAJES[Math.floor(n / 5) % MENSAJES.length] : null;
        var corazon = n % 5 === 1;
        var vertical = window.innerWidth / window.innerHeight <= .9;
        var x, y, radio, techo, ancho, alto;

        if (vertical) {
            var libre = cieloLibre();
            x = mensaje ? 783 : [480, 1080, 780][n % 3] + azar(-70, 70);
            y = libre.centro + (mensaje ? 0 : azar(-.15, .15) * libre.alto);
            radio = Math.min(azar(120, 170), Math.max(80, libre.alto * .5));
            techo = TECHOS[mensaje ? 1 : [1, 2, 1][n % 3]];
            ancho = 680;
            alto = Math.min(libre.alto * .9, 330);
        } else {
            // Horizontal: sobre las casas de los lados, sin tapar a la pareja
            var izquierda = n % 2 === 0;
            var escala = Math.max(lienzoFuegos.clientWidth / ANCHO, lienzoFuegos.clientHeight / ALTO);
            var borde = (ANCHO - lienzoFuegos.clientWidth / escala) / 2;
            if (mensaje) {
                // Espacio entre el borde de la pantalla y el dibujo
                var a = izquierda ? borde + 15 : 1235, b = izquierda ? 325 : ANCHO - borde - 15;
                ancho = Math.max(150, Math.min(270, b - a));
                x = izquierda ? Math.max((a + b) / 2, borde + ancho / 2 + 10) : Math.min((a + b) / 2, ANCHO - borde - ancho / 2 - 10);
                y = 470;
                alto = 260;
            } else {
                x = izquierda ? Math.max(azar(130, 270), borde + 60) : Math.min(azar(1330, 1470), ANCHO - borde - 60);
                y = azar(380, 640);
            }
            radio = azar(120, 180);
            techo = TECHOS[izquierda ? 0 : 2];
        }

        var cohete = {
            x0: techo[0] + azar(-40, 40), y0: techo[1], x: x, y: y, t: 0, subida: .9,
            radio: radio, vida: 1.9, punto: 8, color: COLORES[n % COLORES.length], chispas: []
        };
        var i;
        if (mensaje) {
            var forma = formarMensaje(mensaje, ancho, alto, vertical);
            cohete.mensaje = true;
            cohete.color = mensaje.color;
            cohete.vida = 3.8;
            cohete.punto = forma.punto || Math.max(12, forma.paso * 2);
            cohete.chispas = forma.puntos.map(function (p) { return [p[0] / radio, p[1] / radio, p[2]]; });
        } else if (corazon) {
            cohete.color = COLORES[1];
            cohete.vida = 2.2;
            cohete.radio *= .8;
            for (i = 0; i < 76; i++) cohete.chispas.push(puntoCorazon(i / 76 * Math.PI * 2));
        } else {
            for (i = 0; i < 76; i++) {
                var ang = i / 76 * Math.PI * 2, fuerza = i % 3 ? azar(.85, 1) : azar(.3, .7);
                cohete.chispas.push([Math.cos(ang) * fuerza, Math.sin(ang) * fuerza]);
            }
        }
        cohetes.push(cohete);

        // Cuánto esperar para el siguiente: los mensajes necesitan espacio para leerse
        if (mensaje) proximoCohete = vertical ? 3.6 : 2.2;
        else if (tocaMensaje(lanzados)) proximoCohete = 1.2;
        else proximoCohete = lanzados < 4 ? .4 : azar(.8, 1.5);
    }

    function lineaFuego(x0, y0, x1, y1, color, alfa, grosor) {
        fuegos.strokeStyle = 'rgba(' + color + ',' + alfa + ')';
        fuegos.lineWidth = grosor;
        fuegos.beginPath();
        fuegos.moveTo(x0, y0);
        fuegos.lineTo(x1, y1);
        fuegos.stroke();
    }

    function pintarCohete(c) {
        if (c.t < c.subida) {
            var sube = function (t) {
                var k = limitar(t / c.subida), s = 1 - (1 - k) * (1 - k);
                return [c.x0 + (c.x - c.x0) * k, c.y0 + (c.y - c.y0) * s];
            };
            var cola = sube(c.t - .1), punta = sube(c.t);
            lineaFuego(cola[0], cola[1], punta[0], punta[1], '255,225,170', .7, 2.5);
            brillo(fuegos, punta[0], punta[1], 12, .9, HALO_CALIDO);
            return;
        }
        var t = c.t - c.subida, resto = limitar(1 - t / c.vida);
        // Resplandor al estallar, que también ilumina un poco los techos
        brillo(fuegos, c.x, c.y, c.radio * 2.6, .55 * limitar(1 - t / .6), DESTELLO[c.color]);

        var abre = function (s) { return c.radio * (1 - Math.exp((c.mensaje ? -5 : -3.2) * Math.max(0, s))); };
        var r1 = abre(t), r0 = abre(t - .09);
        // Los mensajes se quedan quietos un momento antes de caer
        var cae = function (s) { return 22 * Math.pow(Math.max(0, c.mensaje ? s - 2.6 : s), 2); };
        var cae1 = cae(t), cae0 = cae(t - .09);
        c.chispas.forEach(function (p, i) {
            var alfa = c.mensaje ? Math.min(1, resto * 3) * (.88 + .12 * Math.sin(t * 9 + i * 2.1)) : Math.pow(resto, 1.2);
            if (resto < (c.mensaje ? .3 : .5)) alfa *= .55 + .45 * Math.sin(t * 28 + i * 2.1);   // centelleo final
            var x = c.x + p[0] * r1, y = c.y + p[1] * r1 + cae1;
            if (!c.mensaje || t < .8) lineaFuego(c.x + p[0] * r0, c.y + p[1] * r0 + cae0, x, y, p[2] || c.color, alfa * .8, 2.6);
            brillo(fuegos, x, y, c.punto, alfa, DESTELLO[p[2] || c.color]);
            if (c.mensaje && !p[2]) brillo(fuegos, x, y, c.punto * .5, alfa * .8, HALO_CALIDO);   // centro más brillante
        });
    }

    function cicloFuegos(ahora) {
        requestAnimationFrame(cicloFuegos);
        if (ahora - antesFuegos < 14) return;
        var dt = Math.min((ahora - antesFuegos) / 1000, .1);
        antesFuegos = ahora;

        if (activo && completo) {
            proximoCohete -= dt;
            if (proximoCohete <= 0) lanzarCohete();
        }
        if (!cohetes.length && !hayFuegos) return;

        fuegos.clearRect(0, 0, ANCHO, ALTO);
        cohetes = cohetes.filter(function (c) {
            c.t += dt;
            return c.t < c.subida + c.vida;
        });
        cohetes.forEach(pintarCohete);
        hayFuegos = cohetes.length > 0;
    }

    function reiniciarFuegos() {
        cohetes = [];
        lanzados = 0;
        proximoCohete = 0;
    }

    // ---------- Ciclo ----------

    var anterior = 0;

    function ciclo(ahora) {
        requestAnimationFrame(ciclo);
        if (ahora - anterior < 30) return;   // unos 30 cuadros por segundo bastan
        var dt = Math.min((ahora - anterior) / 1000, .5);
        anterior = ahora;
        if (activo && !completo && capa.complete && capa.naturalWidth) avanzarDibujo(dt);
        if (!menosMovimiento) pintarCielo(ahora / 1000, dt);
    }
    requestAnimationFrame(ciclo);
    if (!menosMovimiento) {
        fuegos.lineCap = 'round';
        fuegos.globalCompositeOperation = 'lighter';
        requestAnimationFrame(cicloFuegos);
    }

    // ---------- Música y botón ----------

    function actualizarBrillo() {
        var encendido = activo && completo;
        textos.forEach(function (t) { t.classList.toggle('txt-brightness', encendido); });
        lienzoDibujo.classList.toggle('brillando', encendido);
    }

    function cambiarEstado(nuevo) {
        activo = nuevo;
        if (activo) contenedor.classList.add('iniciado');   // el texto baja y se queda abajo
        boton.classList.toggle('latiendo', !activo);
        actualizarBrillo();
    }

    musica.addEventListener('timeupdate', function () {
        var avance = musica.duration && !musica.ended ? musica.currentTime / musica.duration * 100 : 0;
        progreso.style.strokeDasharray = avance + ' 100';
    });
    musica.addEventListener('play', function () { cambiarEstado(true); });
    musica.addEventListener('pause', function () { cambiarEstado(false); });

    boton.addEventListener('click', function () {
        if (!musica.paused) {
            musica.pause();
            return;
        }
        if (musica.ended) reiniciarDibujo();   // al terminar la canción, todo vuelve a empezar
        musica.play();
    });
})();
