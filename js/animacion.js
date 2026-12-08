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
