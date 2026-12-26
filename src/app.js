/* ================================================================== */
/* 霞客行 · 离线 360° 行旅                                             */
/* ================================================================== */
(function () {
  'use strict';

  const PANO = {
    tiantai: {
      id: 'tiantai',
      vol: '壹',
      ord: '第一程',
      mood: '启明',
      year: '1613',
      name: '天台山',
      sub: '石梁飞瀑',
      place: '浙江 · 台州',
      quote: '癸丑之三月晦，自宁海出西门。云散日朗，人意山光，俱有喜态。',
      source: '《游天台山日记》',
      intro: '万历四十一年（1613）春，二十六岁的徐霞客从宁海出发。此行的日记，是现存《徐霞客游记》的开篇。山光与心意都明亮，他写下了“俱有喜态”。',
      view: { yaw: -10, pitch: 2, fov: 66 },
      hotspots: [
        {
          yaw: 1.4, pitch: 2.0, title: '石梁飞瀑',
          quote: '梁阔尺余，长三丈，架两山坳间。',
          source: '《游天台山日记》',
          text: '一块天然石梁横跨两山。今天测得的石梁长约7米、厚约3米，最窄处仅二三十厘米；梁下飞瀑落差三十余米。徐霞客写“阔尺余，长三丈”，是目测之数，却把“奇”与“险”都留在了纸上。'
        },
        {
          yaw: -50.3, pitch: 13.2, title: '心意与山光',
          quote: '云散日朗，人意山光，俱有喜态。',
          source: '《游天台山日记》',
          text: '“人意”与“山光”相对：云散天晴，人的心意也亮起来。这一年他二十六岁。自1607年游太湖起，三十余年间，他的足迹遍及今天十九个省区。对这趟行程，他先写天气，再写心情，最后才写脚下三十里路。'
        },
        {
          yaw: -53.0, pitch: -13.5, title: '以步计程',
          quote: '三十里，至梁隍山。',
          source: '《游天台山日记》',
          text: '他的日记常以里程、方位和地名起笔。三十里、五里、十里——脚走出来的数字，让山水有了可以核对的尺度；也让《徐霞客游记》既是游记，又像一部用脚步写成的地理书。'
        }
      ],
      image: '__IMG_TIantai__'
    },

    huangshan: {
      id: 'huangshan',
      vol: '贰',
      ord: '第二程',
      mood: '登临',
      year: '1616 · 1618',
      name: '黄山',
      sub: '云海与奇峰',
      place: '安徽 · 徽州',
      quote: '因念黄山当生平奇览，而有奇若此，前未一探，兹游快且愧矣。',
      source: '《游黄山日记后》',
      intro: '万历四十四年（1616），徐霞客初游黄山；两年后再至。面对浓雾中时隐时现的天都、莲花诸峰，他写下“兹游快且愧矣”：“快”是见到奇景的欢喜，“愧”是相见太晚的遗憾。',
      view: { yaw: -11, pitch: 3.5, fov: 66 },
      hotspots: [
        {
          yaw: 0, pitch: 14.0, title: '天都峰',
          quote: '予至其前，则雾徙于后；予越其右，则雾出于左。',
          source: '《游黄山日记后》',
          text: '云来云去，像在与他追逐。他写“下盼诸峰，时出为碧峤，时没为银海”，又写浓雾中的天都峰——日影、松柏、石级，都被他一笔一笔记下。登山的乐趣，有时就在这种与天气的周旋里。'
        },
        {
          yaw: -29.9, pitch: -13.2, title: '银海',
          quote: '下盼诸峰，时出为碧峤，时没为银海。',
          source: '《游黄山日记后》',
          text: '这是从天都峰向下看的景象：云起时，群峰沉入银色的海；云退时，又露出碧色的山尖。黄山的美，不只在静止的山形，也在山与云的呼吸之间。'
        },
        {
          yaw: -54.4, pitch: -1.5, title: '石上松',
          quote: '其松犹有曲挺纵横者；柏虽大干如臂，无不平贴石上如苔藓然。',
          source: '《游黄山日记后》',
          text: '黄山的松柏不长在平地上，它们从石缝里挣出来，曲挺纵横，贴着岩壁。一句“如苔藓然”，写尽了风与石在树身上留下的形状。'
        }
      ],
      image: '__IMG_Huangshan__'
    },

    huashan: {
      id: 'huashan',
      vol: '叁',
      ord: '第三程',
      mood: '凌险',
      year: '1623',
      name: '华山',
      sub: '片削层悬',
      place: '陕西 · 华阴',
      quote: '不特三峰秀绝，而东西拥攒诸峰，俱片削层悬。',
      source: '《游太华山日记》',
      intro: '天启三年（1623）春，徐霞客游罢嵩山，西入潼关，访西岳华山。他攀铁锁上千尺幢、百尺峡，过苍龙岭，登临东、南、西三峰；华山“片削层悬”的崖壁，被他一一记入按日编排的行程。',
      view: { yaw: -9, pitch: 3, fov: 66 },
      hotspots: [
        {
          yaw: 1.4, pitch: 14.0, title: '芙蓉片削',
          quote: '不特三峰秀绝，而东西拥攒诸峰，俱片削层悬。',
          source: '《游太华山日记》',
          text: '“芙蓉”是华山五峰的远影：从潼关外百里望去，山峰像一片片莲花擎向云表。徐霞客先写三峰秀绝，再把目光移向东西簇拥的群峰——它们像被刀削过一般，一层层悬在崖上。寥寥十余字，既写形，也点出华山花岗岩崖壁陡立的山骨。'
        },
        {
          yaw: -4.1, pitch: -16.2, title: '苍龙岭',
          quote: '舍之南，上苍龙岭，过日月岩。去犁沟又五里，始上三峰足。',
          source: '《游太华山日记》',
          text: '苍龙岭是一道窄长的山脊，两侧都是深谷，石级与铁索顺着脊背向上，远望如龙。徐霞客只平平记下“上苍龙岭，过日月岩”，背后却是步步攀锁的险途。再往前五里，才到三峰脚下；他写险从不夸张，只把走过的路一一记下。'
        },
        {
          yaw: -50.0, pitch: 3.5, title: '峪口松风',
          quote: '由峪口入，两崖壁立，一溪中出，玉泉院当其左。',
          source: '《游太华山日记》',
          text: '入华山峪，两崖如壁，一溪从中流出，玉泉院就坐在溪的左岸。后世徒步登华山，多从这里起步。徐霞客没有细写松，却把“崖—溪—道院”的位置交代得清清楚楚；今日峪中松影与溪声，仍可与这段文字对照着看。'
        }
      ],
      image: '__IMG_Huashan__'
    },

    lijiang: {
      id: 'lijiang',
      vol: '肆',
      ord: '第四程',
      mood: '泛舟',
      year: '1637',
      name: '漓江',
      sub: '碧莲玉笋',
      place: '广西 · 桂林',
      quote: '晓月漾波，奇峰环棹，觉夜来幽奇之景，又翻出一段空明色相矣。',
      source: '《粤西游日记一》',
      intro: '崇祯十年（1637）五月二十二日，徐霞客从桂林乘舟南下阳朔。晓月漾波，奇峰环棹；一路水程，他把漓江的航道、洲渚与峰林一一写进《粤西游日记》。',
      view: { yaw: -8, pitch: 3, fov: 66 },
      hotspots: [
        {
          yaw: -29.9, pitch: 5.9, title: '碧莲玉笋',
          quote: '又南十里，则龙头山铮铮露骨，而阳朔县之四围，攒作碧莲玉笋世界矣。',
          source: '《粤西游日记一》',
          text: '船近阳朔，龙头山露出嶙峋石骨，四周群峰簇拥，像一朵朵碧莲、一根根玉笋。这是徐霞客给桂林喀斯特峰林留下的著名比喻：山不是一堵墙，而是一丛丛从江岸与平地间冒出的莲与笋。'
        },
        {
          yaw: -49.9, pitch: 19.9, title: '晓月漾波',
          quote: '鸡鸣，恭城客登陆去，即棹舟南行。晓月漾波，奇峰环棹，觉夜来幽奇之景，又翻出一段空明色相矣。',
          source: '《粤西游日记一》',
          text: '天未亮，同船赴恭城的客人上岸，船家解缆南行。晓月倒映江波，奇峰环着船桨，昨夜幽暗的景致忽然翻成一片空明。徐霞客写景常从“时间”落笔：同一条江，天色一变，便换一重色相。'
        },
        {
          yaw: 0, pitch: -20.6, title: '舟行碧水',
          quote: '漓江自桂林南来，两岸森壁回峰，中多洲渚分合，无翻流之石，直泻之湍，故舟行屈曲石穴间，无妨夜棹。',
          source: '《粤西游日记一》',
          text: '徐霞客在日记后附了一段水道总述：漓江从桂林南来，两岸石壁回环，江中沙洲时分时合，没有横江乱石，也没有直泻的急湍，所以船能在曲折的峰影间安稳夜行。山水之美之外，这是一位考察者对航道水文的精确判断。'
        }
      ],
      image: '__IMG_Lijiang__'
    },

    jizushan: {
      id: 'jizushan',
      vol: '伍',
      ord: '第五程',
      mood: '归处',
      year: '1638 · 1640',
      name: '鸡足山',
      sub: '悉檀寺的灯',
      place: '云南 · 宾川',
      quote: '悉檀为鸡山最东丛林，后倚九重崖，前临黑龙潭，而前则回龙两层环之。',
      source: '《滇游日记》',
      intro: '崇祯十一年冬，徐霞客抵达鸡足山。同行僧人静闻已在途中病故，他带着静闻的遗骨继续西行，将其安葬在文笔峰下。此后，他在悉檀寺应僧人之请修《鸡山志》，并在这座山上走完了他最后一次远行。1640年病归，1641年在家中去世。',
      view: { yaw: -7, pitch: 3, fov: 66 },
      hotspots: [
        {
          yaw: 0, pitch: -8.1, title: '悉檀寺',
          quote: '悉檀为鸡山最东丛林，后倚九重崖，前临黑龙潭，而前则回龙两层环之。',
          source: '《滇游日记》',
          text: '“丛林”是寺院。悉檀寺背倚九重崖，前临黑龙潭，回龙山两层环抱。他先写方位，再写寺院，像在给一座山画地图。抵达鸡足山后，他先住大觉寺，后来移居悉檀寺。'
        },
        {
          yaw: -0.7, pitch: -17.7, title: '行旅的终章',
          quote: '',
          source: '',
          text: '现存《徐霞客游记》的最后一笔，停在崇祯十二年（1639）九月十四日。此后他主要留在悉檀寺修《鸡山志》。崇祯十三年（1640）正月，足疾使他无法行走；丽江土司木增派人用竹椅抬他下山，踏上归途。1641年，他在江阴家中去世。'
        },
        {
          yaw: -39.4, pitch: -3.7, title: '一锸埋骨',
          quote: '吾荷一锸来，何处不可埋吾骨耶？',
          source: '陈函辉《徐霞客墓志铭》',
          text: '湘江遇盗后，同行者劝他：死里逃生，不如就此停下。徐霞客说：我带着一把铁锹来，哪里不能埋我的骨头？同行僧人静闻后来伤重去世，他带着静闻的遗骨继续西行，终于将其安葬在鸡足山文笔峰下。'
        }
      ],
      image: '__IMG_Jizushan__'
    }
  };

  const ORDER = ['tiantai', 'huangshan', 'huashan', 'lijiang', 'jizushan'];
  const ROMAN = ['一', '二', '三', '四', '五'];
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const PITCH_MIN = -44, PITCH_MAX = 44;
  const FOV_MIN = 34, FOV_MAX = 90;
  const $ = function (selector, root) { return (root || document).querySelector(selector); };
  const $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
  const clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
  const rad = function (deg) { return deg * Math.PI / 180; };
  const deg = function (radians) { return radians * 180 / Math.PI; };
  const PITCH_MIN_RAD = rad(PITCH_MIN), PITCH_MAX_RAD = rad(PITCH_MAX);
  const qs = new URLSearchParams(window.location.search);

  const el = {
    body: document.body,
    stage: $('#stage'),
    canvas: $('#gl'),
    fallback: $('#fallback'),
    fallbackImg: $('#fallback-img'),
    hotspots: $('#hotspots'),
    panel: $('#panel'),
    panelOpen: $('#panel-open'),
    chapters: $('#chapters'),
    hint: $('#hint'),
    fade: $('#fade'),
    cover: $('#cover'),
    loader: $('#loader'),
    about: $('#about'),
    aboutClose: $('#about-close'),
    aboutBack: $('#about-back'),
    tourBtn: $('#tour-btn'),
    resetBtn: $('#reset-btn'),
    aboutBtn: $('#about-btn'),
    fsBtn: $('#fs-btn'),
    enterBtn: $('#enter-btn'),
    coverAboutBtn: $('#cover-about-btn')
  };

  const state = {
    sceneId: '',
    hotspot: -1,
    yaw: 0,
    pitch: 0,
    fov: 64,
    targetYaw: null,
    targetPitch: null,
    targetFov: null,
    viewToken: 0,
    autoTour: false,
    tourDir: 1,
    lastFrame: 0,
    velocity: { yaw: 0, pitch: 0 },
    dragging: false,
    pointers: new Map(),
    pinch: null,
    raf: 0,
    dirty: true,
    gl: null,
    program: null,
    uniforms: {},
    buffer: null,
    texture: null,
    images: new Map(),
    loadingToken: 0,
    panelCollapsed: false,
    panelOpen: false,
    modalOpen: false,
    coverOpen: true,
    aboutReturnFocus: null,
    canvasReady: false,
    fallbackMode: false,
    lastMove: 0,
    sceneLoading: false
  };

  /* ------------------------------------------------------------------ */
  /* small helpers                                                       */
  /* ------------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function quoteHtml(h) {
    if (!h.quote) return '';
    return '<blockquote class="scene-quote">“' + esc(h.quote) + '”</blockquote>' +
      '<div class="source">—— ' + esc(h.source) + '</div>';
  }

  function sceneDefaultFov(scene, aspect) {
    let fov = scene.view.fov;
    if (aspect < 0.8) fov = Math.min(FOV_MAX, fov + 16);
    else if (aspect < 1.05) fov = Math.min(FOV_MAX, fov + 7);
    return fov;
  }

  function sceneStartYaw(scene) {
    const aspect = window.innerWidth / window.innerHeight;
    // on a portrait phone the frame is narrow: centre the hero subject
    return aspect < 0.8 ? (scene.view.mobileYaw != null ? scene.view.mobileYaw : 0) : scene.view.yaw;
  }

  function sceneStartPitch(scene) {
    const aspect = window.innerWidth / window.innerHeight;
    // the phone drawer covers the lower third, so tilt a little downward and
    // let the main subject sit in the clear upper part of the frame
    return clamp(scene.view.pitch - (aspect < 0.8 ? 12 : 0), PITCH_MIN, PITCH_MAX);
  }

  /* ------------------------------------------------------------------ */
  /* webgl renderer                                                      */
  /* ------------------------------------------------------------------ */
  const VERT = [
    'attribute vec2 a_pos;',
    'varying vec2 v_pos;',
    'void main() {',
    '  v_pos = a_pos;',
    '  gl_Position = vec4(a_pos, 0.0, 1.0);',
    '}'
  ].join('\n');

  const FRAG = [
    'precision highp float;',
    'varying vec2 v_pos;',
    'uniform sampler2D u_tex;',
    'uniform vec2 u_res;',
    'uniform float u_yaw;',
    'uniform float u_pitch;',
    'uniform float u_fov;',
    'const float PI = 3.141592653589793;',
    'void main() {',
    '  float aspect = u_res.x / u_res.y;',
    '  float ty = tan(u_fov * 0.5);',
    '  float cy = cos(u_yaw), sy = sin(u_yaw);',
    '  float cp = cos(u_pitch), sp = sin(u_pitch);',
    '  vec3 forward = vec3(sy * cp, sp, -cy * cp);',
    '  vec3 right = vec3(cy, 0.0, sy);',
    '  vec3 up = vec3(-sy * sp, cp, cy * sp);',
    '  vec3 dir = normalize(forward + right * (v_pos.x * aspect * ty) + up * (v_pos.y * ty));',
    '  float lon = atan(dir.x, -dir.z);',
    '  float lat = asin(clamp(dir.y, -1.0, 1.0));',
    '  vec2 uv = vec2(0.5 + lon / (2.0 * PI), 0.5 - lat / PI);',
    '  gl_FragColor = vec4(texture2D(u_tex, uv).rgb, 1.0);',
    '}'
  ].join('\n');

  function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error('Shader compile failed: ' + log);
    }
    return shader;
  }

  function initGL() {
    const gl = el.canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }) ||
      el.canvas.getContext('experimental-webgl');
    if (!gl) return false;
    try {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error('Program link failed: ' + gl.getProgramInfoLog(program));
      }
      gl.useProgram(program);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(program, 'a_pos');
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      state.gl = gl;
      state.program = program;
      state.buffer = buffer;
      state.uniforms = {
        tex: gl.getUniformLocation(program, 'u_tex'),
        res: gl.getUniformLocation(program, 'u_res'),
        yaw: gl.getUniformLocation(program, 'u_yaw'),
        pitch: gl.getUniformLocation(program, 'u_pitch'),
        fov: gl.getUniformLocation(program, 'u_fov')
      };
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  }

  function resizeCanvas() {
    if (!state.gl) return;
    const gl = state.gl;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
    const w = Math.max(1, Math.floor(window.innerWidth * dpr));
    const h = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (el.canvas.width !== w || el.canvas.height !== h) {
      el.canvas.width = w;
      el.canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    state.dirty = true;
  }

  function loadImage(sceneId) {
    if (state.images.has(sceneId)) return Promise.resolve(state.images.get(sceneId));
    return new Promise(function (resolve, reject) {
      const img = new Image();
      img.decoding = 'async';
      img.onload = function () {
        state.images.set(sceneId, img);
        resolve(img);
      };
      img.onerror = function () { reject(new Error('无法载入全景：' + sceneId)); };
      img.src = PANO[sceneId].image;
    });
  }

  function uploadTexture(img) {
    const gl = state.gl;
    if (!gl) return;
    const tex = state.texture || gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
    if (aniso) {
      const max = gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, max));
    }
    state.texture = tex;
    state.dirty = true;
  }

  function draw() {
    const gl = state.gl;
    if (!gl || !state.texture) return;
    gl.useProgram(state.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, state.buffer);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, state.texture);
    gl.uniform1i(state.uniforms.tex, 0);
    gl.uniform2f(state.uniforms.res, el.canvas.width, el.canvas.height);
    gl.uniform1f(state.uniforms.yaw, state.yaw);
    gl.uniform1f(state.uniforms.pitch, state.pitch);
    gl.uniform1f(state.uniforms.fov, rad(state.fov));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* ------------------------------------------------------------------ */
  /* markers                                                             */
  /* ------------------------------------------------------------------ */
  function makeHotspots() {
    const s = PANO[state.sceneId];
    el.hotspots.innerHTML = s.hotspots.map(function (h, i) {
      return '<button class="hotspot" type="button" data-index="' + i + '" aria-label="印记：' + esc(h.title) + '，查看原文">' +
        '<span class="hotspot-pulse" aria-hidden="true"></span>' +
        '<span class="hotspot-dot" aria-hidden="true"></span>' +
        '<span class="hotspot-label">' + esc(h.title) + '</span>' +
        '</button>';
    }).join('');
  }

  function updateHotspots() {
    const s = PANO[state.sceneId];
    if (!s) return;
    const buttons = $$('.hotspot', el.hotspots);
    if (!buttons.length) return;
    const gl = state.gl;
    if (!gl) return;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const aspect = W / H;
    const ty = Math.tan(rad(state.fov) * 0.5);
    const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw);
    const cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);
    const fwd = [sy * cp, sp, -cy * cp];
    const right = [cy, 0, sy];
    const up = [-sy * sp, cp, cy * sp];
    for (let i = 0; i < buttons.length; i++) {
      const h = s.hotspots[i];
      const hy = rad(h.yaw), hp = rad(h.pitch);
      const d = [Math.sin(hy) * Math.cos(hp), Math.sin(hp), -Math.cos(hy) * Math.cos(hp)];
      const cx = d[0] * right[0] + d[1] * right[1] + d[2] * right[2];
      const cyv = d[0] * up[0] + d[1] * up[1] + d[2] * up[2];
      const cz = d[0] * fwd[0] + d[1] * fwd[1] + d[2] * fwd[2];
      const btn = buttons[i];
      if (cz <= 0.04) {
        btn.classList.add('is-hidden');
        continue;
      }
      const ndcX = (cx / cz) / (aspect * ty);
      const ndcY = (cyv / cz) / ty;
      const visible = ndcX > -1.05 && ndcX < 1.05 && ndcY > -1.05 && ndcY < 1.05;
      if (!visible) {
        btn.classList.add('is-hidden');
        continue;
      }
      const x = (ndcX * 0.5 + 0.5) * W;
      const y = (1 - (ndcY * 0.5 + 0.5)) * H;
      btn.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%, -50%)';
      btn.classList.remove('is-hidden');
    }
  }

  /* ------------------------------------------------------------------ */
  /* rendering loop                                                      */
  /* ------------------------------------------------------------------ */
  function scheduleFrame() {
    if (state.raf) return;
    state.raf = window.requestAnimationFrame(frame);
  }

  function frame(ts) {
    state.raf = 0;
    const dt = Math.min(0.05, Math.max(0.001, (ts - (state.lastFrame || ts)) / 1000));
    state.lastFrame = ts;
    let active = false;

    if (state.viewToken && state.targetYaw != null) {
      const token = state.viewToken;
      const now = ts;
      const progress = clamp((now - (state.viewStart || now)) / (state.viewDuration || 650), 0, 1);
      if (!state.viewStart) state.viewStart = now;
      const ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      state.yaw = state.viewFromYaw + (state.targetYaw - state.viewFromYaw) * ease;
      state.pitch = state.viewFromPitch + (state.targetPitch - state.viewFromPitch) * ease;
      if (state.targetFov != null) state.fov = state.viewFromFov + (state.targetFov - state.viewFromFov) * ease;
      state.dirty = true;
      if (progress >= 1) {
        state.yaw = state.targetYaw;
        state.pitch = state.targetPitch;
        if (state.targetFov != null) state.fov = state.targetFov;
        state.viewToken = 0;
        state.targetYaw = null;
        state.targetPitch = null;
        state.targetFov = null;
      } else {
        active = true;
      }
      if (token !== state.viewToken && !active) { /* animation was cancelled */ }
    }

    if (state.autoTour && !state.dragging && !state.modalOpen) {
      const base = rad(sceneStartYaw(PANO[state.sceneId]));
      const amp = rad(33);
      state.yaw += state.tourDir * rad(0.62) * dt;
      if (state.yaw > base + amp) { state.yaw = base + amp; state.tourDir = -1; }
      if (state.yaw < base - amp) { state.yaw = base - amp; state.tourDir = 1; }
      state.dirty = true;
      active = true;
    }

    if (!state.dragging && (Math.abs(state.velocity.yaw) > 0.00005 || Math.abs(state.velocity.pitch) > 0.00005)) {
      state.yaw += state.velocity.yaw * dt;
      state.pitch = clamp(state.pitch + state.velocity.pitch * dt, PITCH_MIN_RAD, PITCH_MAX_RAD);
      const decay = Math.pow(0.9, dt * 60);
      state.velocity.yaw *= decay;
      state.velocity.pitch *= decay;
      state.dirty = true;
      active = true;
    }

    if (state.dirty) {
      draw();
      updateHotspots();
      state.dirty = false;
    }

    if (active || state.autoTour || state.viewToken) {
      scheduleFrame();
    } else {
      state.lastFrame = 0;
    }
  }

  function requestRender() {
    state.dirty = true;
    scheduleFrame();
  }

  /* ------------------------------------------------------------------ */
  /* camera                                                              */
  /* ------------------------------------------------------------------ */
  function applyView(view, animate) {
    const s = PANO[state.sceneId];
    const aspect = window.innerWidth / window.innerHeight;
    const fov = view.fov != null ? view.fov : sceneDefaultFov(s, aspect);
    if (reduceMotion || animate === false) {
      state.yaw = rad(view.yaw);
      state.pitch = rad(clamp(view.pitch, PITCH_MIN, PITCH_MAX));
      state.fov = fov;
      state.viewToken = 0;
      state.targetYaw = null;
      state.targetPitch = null;
      state.targetFov = null;
      requestRender();
    } else {
      const targetYaw = rad(view.yaw);
      let delta = targetYaw - state.yaw;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      state.viewFromYaw = state.yaw;
      state.viewFromPitch = state.pitch;
      state.viewFromFov = state.fov;
      state.viewStart = 0;
      state.viewDuration = 720;
      state.targetYaw = state.yaw + delta;
      state.targetPitch = rad(clamp(view.pitch, PITCH_MIN, PITCH_MAX));
      state.targetFov = fov;
      state.viewToken = (state.viewToken + 1) || 1;
      scheduleFrame();
    }
  }

  function resetView() {
    if (!state.sceneId) return;
    const s = PANO[state.sceneId];
    applyView({ yaw: sceneStartYaw(s), pitch: sceneStartPitch(s), fov: sceneDefaultFov(s, window.innerWidth / window.innerHeight) }, true);
  }

  function stopCameraAnimation() {
    state.viewToken = 0;
    state.targetYaw = null;
    state.targetPitch = null;
    state.targetFov = null;
    state.viewStart = 0;
  }

  function focusHotspot(index) {
    const s = PANO[state.sceneId];
    if (!s || !s.hotspots[index]) return;
    const h = s.hotspots[index];
    state.autoTour = false;
    updateTourButton();
    state.hotspot = index;
    $$('.hotspot', el.hotspots).forEach(function (b, i) { b.classList.toggle('is-active', i === index); });
    applyView({ yaw: h.yaw, pitch: h.pitch, fov: state.fov }, true);
    renderPanel(true);
  }

  /* ------------------------------------------------------------------ */
  /* content / panel                                                     */
  /* ------------------------------------------------------------------ */
  function nextLabel() {
    const idx = ORDER.indexOf(state.sceneId);
    if (idx < ORDER.length - 1) {
      const n = PANO[ORDER[idx + 1]];
      return '下一程 · ' + n.name + ' <span aria-hidden="true">→</span>';
    }
    return '尾声 · 徐霞客其人 <span aria-hidden="true">→</span>';
  }

  function renderPanel(hotspotMode) {
    const s = PANO[state.sceneId];
    if (!s) return;
    const hotspotCard = !!(hotspotMode && state.hotspot >= 0);
    if (hotspotCard) {
      const h = s.hotspots[state.hotspot];
      const total = s.hotspots.length;
      el.panel.innerHTML =
        '<div class="panel-head"><div class="kicker"><span>' + esc(s.ord) + ' · 印记</span><span class="year">' + esc(s.year) + '</span></div>' +
        '<button class="panel-close" type="button" data-action="collapse" aria-label="收起行旅面板">—</button></div>' +
        '<button class="back-btn" type="button" data-action="back">← 返回 ' + esc(s.name) + '</button>' +
        '<h2 class="hotspot-title">' + esc(h.title) + '</h2>' +
        quoteHtml(h) +
        '<p class="scene-intro">' + esc(h.text) + '</p>' +
        '<div class="hs-pager">' +
        '<button type="button" data-action="hotspot-prev" ' + (state.hotspot <= 0 ? 'disabled' : '') + '><span aria-hidden="true">←</span> 上一处</button>' +
        '<button type="button" data-action="hotspot-next" ' + (state.hotspot >= total - 1 ? 'disabled' : '') + '>下一处 <span aria-hidden="true">→</span></button>' +
        '</div>';
    } else {
      const list = s.hotspots.map(function (h, i) {
        return '<button class="hs-row" type="button" data-action="hotspot" data-index="' + i + '">' +
          '<span class="hs-num" aria-hidden="true">' + (ROMAN[i] || '·') + '</span>' +
          '<span class="hs-name">' + esc(h.title) + '</span>' +
          '<span class="hs-arrow" aria-hidden="true">↗</span>' +
          '</button>';
      }).join('');
      el.panel.innerHTML =
        '<div class="panel-head"><div class="kicker"><span>' + esc(s.ord) + ' · ' + esc(s.mood) + '</span><span class="year">' + esc(s.year) + '</span></div>' +
        '<button class="panel-close" type="button" data-action="collapse" aria-label="收起行旅面板">—</button></div>' +
        '<h2 class="scene-title">' + esc(s.name) + '</h2>' +
        '<div class="scene-sub">' + esc(s.sub) + '</div>' +
        '<div class="scene-place">' + esc(s.place) + '</div>' +
        '<button class="panel-more" type="button" data-action="more" aria-expanded="false">' +
          '<span class="panel-more-title">展开全文</span>' +
          '<span class="panel-more-meta">引文 · 讲解 · ' + s.hotspots.length + ' 处印记</span>' +
          '<span class="panel-more-arrow" aria-hidden="true">↓</span>' +
        '</button>' +
        '<blockquote class="scene-quote">“' + esc(s.quote) + '”</blockquote>' +
        '<div class="source">—— ' + esc(s.source) + '</div>' +
        '<p class="scene-intro">' + esc(s.intro) + '</p>' +
        '<div class="panel-rule"><span>山中印记</span><button class="text-btn" type="button" data-action="reset">回正视角</button></div>' +
        '<div class="hs-list">' + list + '</div>' +
        '<div class="panel-next"><button class="next-btn" type="button" data-action="next">' + nextLabel() + '</button></div>';
    }
    el.panel.classList.toggle('is-hotspot', hotspotCard);
    setPanelOpen(false);
  }

  function updateMarkersForScene() {
    makeHotspots();
    updateHotspots();
  }

  function updateChapters() {
    el.chapters.innerHTML = ORDER.map(function (id) {
      const s = PANO[id];
      return '<button class="chapter" type="button" data-scene="' + id + '" ' +
        (id === state.sceneId ? 'aria-current="true"' : '') + '>' +
        '<span class="c-vol">' + esc(s.vol) + '</span>' +
        '<span class="c-name">' + esc(s.name) + '</span>' +
        '<span class="c-year">' + esc(s.year) + '</span></button>';
    }).join('') +
      '<button class="chapter chapter-epilogue" type="button" data-action="about">' +
      '<span class="c-vol">终</span><span class="c-name">尾声</span></button>';
  }

  function setPanelCollapsed(collapsed) {
    state.panelCollapsed = collapsed;
    if (collapsed) setPanelOpen(false);
    el.panel.classList.toggle('collapsed', collapsed);
    el.panelOpen.hidden = !collapsed;
    if (collapsed) {
      if (el.panel.contains(document.activeElement)) document.activeElement.blur();
    }
  }

  /* compact mode on phones: the scene panel starts as a short title card and
     the quote / intro / markers only show after "展开全文" (class is-open) */
  function setPanelOpen(open) {
    state.panelOpen = !!open;
    el.panel.classList.toggle('is-open', state.panelOpen);
    const more = el.panel.querySelector('.panel-more');
    if (more) more.setAttribute('aria-expanded', state.panelOpen ? 'true' : 'false');
    if (state.panelOpen) el.panel.scrollTop = 0;
  }

  /* ------------------------------------------------------------------ */
  /* scenes                                                              */
  /* ------------------------------------------------------------------ */
  async function setScene(id, opts) {
    opts = opts || {};
    if (!PANO[id]) return;
    if (state.sceneLoading) return;
    state.sceneLoading = true;
    const same = id === state.sceneId;
    const token = ++state.loadingToken;

    if (!same && !opts.instant) {
      el.fade.classList.add('is-on');
      await new Promise(function (resolve) { window.setTimeout(resolve, reduceMotion ? 10 : 260); });
    }

    try {
      const img = await loadImage(id);
      if (token !== state.loadingToken) return;
      if (state.fallbackMode) {
        el.fallbackImg.src = img.src;
      } else {
        uploadTexture(img);
      }
      state.sceneId = id;
      state.hotspot = -1;
      state.autoTour = false;
      updateTourButton();
      state.velocity.yaw = 0;
      state.velocity.pitch = 0;
      state.pointers.clear();
      state.dragging = false;
      state.pinch = null;
      el.canvas.classList.remove('is-dragging');
      const aspect = window.innerWidth / window.innerHeight;
      const view = {
        yaw: opts.yaw != null ? opts.yaw : sceneStartYaw(PANO[id]),
        pitch: opts.pitch != null ? opts.pitch : sceneStartPitch(PANO[id]),
        fov: opts.fov != null ? opts.fov : sceneDefaultFov(PANO[id], aspect)
      };
      view.pitch = clamp(view.pitch, PITCH_MIN, PITCH_MAX);
      state.yaw = rad(view.yaw);
      state.pitch = rad(view.pitch);
      state.fov = clamp(view.fov, FOV_MIN, FOV_MAX);
      stopCameraAnimation();
      el.canvas.setAttribute('aria-label', '360°全景：' + PANO[id].name + ' · ' + PANO[id].sub);
      el.cover.style.backgroundImage = '';
      updateChapters();
      makeHotspots();
      renderPanel(false);
      updateHotspots();
      requestRender();
      if (opts.modal) openAbout();
      if (opts.hotspot != null) {
        const index = Number(opts.hotspot);
        if (!isNaN(index) && index >= 0 && index < PANO[id].hotspots.length) {
          window.setTimeout(function () { focusHotspot(index); }, 80);
        }
      }
    } catch (err) {
      console.error(err);
      showFallback();
    } finally {
      if (token === state.loadingToken) {
        state.sceneLoading = false;
        el.fade.classList.remove('is-on');
      }
    }
  }

  function nextScene() {
    const idx = ORDER.indexOf(state.sceneId);
    if (idx < ORDER.length - 1) setScene(ORDER[idx + 1]);
    else openAbout();
  }

  /* ------------------------------------------------------------------ */
  /* fallback                                                            */
  /* ------------------------------------------------------------------ */
  function showFallback() {
    state.fallbackMode = true;
    el.fallback.hidden = false;
    el.canvas.style.display = 'none';
    el.hotspots.style.display = 'none';
    el.tourBtn.disabled = true;
    el.tourBtn.title = '当前浏览环境不支持 360° 环视';
    if (!state.sceneId) {
      state.sceneId = ORDER[0];
    }
    el.fallbackImg.src = PANO[state.sceneId].image;
    el.canvasReady = false;
    el.loader.classList.add('is-hidden');
  }

  /* ------------------------------------------------------------------ */
  /* cover / about                                                       */
  /* ------------------------------------------------------------------ */
  function hideCover(instant) {
    if (!state.coverOpen) return;
    state.coverOpen = false;
    el.body.classList.remove('cover-open');
    if (instant || reduceMotion) {
      el.cover.classList.add('is-hidden');
    } else {
      el.cover.classList.add('is-hidden');
    }
    state.autoTour = false;
    updateTourButton();
  }

  function enter(sceneId) {
    const target = sceneId || ORDER[0];
    hideCover(false);
    if (target !== state.sceneId) {
      setScene(target);
    } else {
      // same scene: just reveal the panel
      setPanelCollapsed(false);
    }
  }

  function openAbout() {
    if (state.modalOpen) return;
    state.modalOpen = true;
    state.aboutReturnFocus = document.activeElement;
    el.about.hidden = false;
    el.body.classList.add('modal-open');
    window.setTimeout(function () { el.aboutClose.focus(); }, 30);
  }

  function closeAbout() {
    if (!state.modalOpen) return;
    state.modalOpen = false;
    el.about.hidden = true;
    el.body.classList.remove('modal-open');
    if (state.aboutReturnFocus && typeof state.aboutReturnFocus.focus === 'function') {
      state.aboutReturnFocus.focus();
    }
  }

  function updateTourButton() {
    if (!el.tourBtn) return;
    el.tourBtn.setAttribute('aria-pressed', state.autoTour ? 'true' : 'false');
    el.tourBtn.textContent = state.autoTour ? '暂停巡游' : '自动巡游';
    el.body.classList.toggle('auto-tour', state.autoTour);
  }

  function toggleTour() {
    state.autoTour = !state.autoTour;
    if (state.autoTour && state.sceneId) {
      const s = PANO[state.sceneId];
      const aspect = window.innerWidth / window.innerHeight;
      stopCameraAnimation();
      state.velocity.yaw = 0;
      state.velocity.pitch = 0;
      state.tourDir = 1;
      state.yaw = rad(sceneStartYaw(s));
      state.pitch = rad(sceneStartPitch(s));
      state.fov = sceneDefaultFov(s, aspect);
      requestRender();
    }
    updateTourButton();
    if (state.autoTour) { state.lastFrame = 0; scheduleFrame(); }
  }

  /* ------------------------------------------------------------------ */
  /* pointer / wheel / keyboard                                          */
  /* ------------------------------------------------------------------ */
  function canvasPointers() {
    return Array.from(state.pointers.values());
  }

  function pointerDistance() {
    const pts = canvasPointers();
    if (pts.length < 2) return 0;
    const dx = pts[0].x - pts[1].x;
    const dy = pts[0].y - pts[1].y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (state.fallbackMode) return;
    el.canvas.setPointerCapture && el.canvas.setPointerCapture(e.pointerId);
    state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (state.pointers.size === 1) {
      state.dragging = true;
      state.dragLast = { x: e.clientX, y: e.clientY, t: performance.now() };
      state.velocity.yaw = 0;
      state.velocity.pitch = 0;
      state.autoTour = false;
      updateTourButton();
      stopCameraAnimation();
      el.canvas.classList.add('is-dragging');
    } else if (state.pointers.size === 2) {
      state.pinch = { distance: pointerDistance(), fov: state.fov };
      state.velocity.yaw = 0;
      state.velocity.pitch = 0;
    }
    e.preventDefault();
  }

  function onPointerMove(e) {
    if (!state.pointers.has(e.pointerId)) return;
    const pts = state.pointers;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2 && state.pinch) {
      const d = pointerDistance();
      if (d > 0) {
        state.fov = clamp(state.pinch.fov * state.pinch.distance / d, FOV_MIN, FOV_MAX);
        state.dirty = true;
        scheduleFrame();
      }
    } else if (pts.size === 1 && state.dragging) {
      const now = performance.now();
      const dx = e.clientX - state.dragLast.x;
      const dy = e.clientY - state.dragLast.y;
      const dt = Math.max(8, now - state.dragLast.t);
      const k = rad(state.fov) / Math.max(1, window.innerHeight);
      const dYaw = -dx * k;
      const dPitch = dy * k;
      state.yaw += dYaw;
      state.pitch = clamp(state.pitch + dPitch, PITCH_MIN_RAD, PITCH_MAX_RAD);
      state.velocity.yaw = dYaw / (dt / 1000);
      state.velocity.pitch = dPitch / (dt / 1000);
      state.dragLast = { x: e.clientX, y: e.clientY, t: now };
      state.dirty = true;
      scheduleFrame();
    }
  }

  function onPointerUp(e) {
    if (!state.pointers.has(e.pointerId)) return;
    state.pointers.delete(e.pointerId);
    if (state.pointers.size === 0) {
      state.dragging = false;
      state.pinch = null;
      el.canvas.classList.remove('is-dragging');
      const now = performance.now();
      if (now - (state.dragLast ? state.dragLast.t : now) > 140) {
        state.velocity.yaw = 0;
        state.velocity.pitch = 0;
      }
      if (Math.abs(state.velocity.yaw) > 2.5) state.velocity.yaw = Math.sign(state.velocity.yaw) * 2.5;
      if (Math.abs(state.velocity.pitch) > 1.5) state.velocity.pitch = Math.sign(state.velocity.pitch) * 1.5;
      if (Math.abs(state.velocity.yaw) > 0.00005 || Math.abs(state.velocity.pitch) > 0.00005) scheduleFrame();
    } else if (state.pointers.size === 1) {
      const p = canvasPointers()[0];
      state.dragLast = { x: p.x, y: p.y, t: performance.now() };
      state.pinch = null;
    }
  }

  function onWheel(e) {
    if (state.modalOpen || state.fallbackMode) return;
    if (e.target.closest && e.target.closest('.panel, .modal, .chapters, .topbar')) return;
    e.preventDefault();
    const delta = e.deltaY;
    const factor = Math.abs(delta) > 60 ? 2.2 : 1.4;
    state.fov = clamp(state.fov + Math.sign(delta) * factor, FOV_MIN, FOV_MAX);
    stopCameraAnimation();
    state.dirty = true;
    scheduleFrame();
  }

  function onKeyDown(e) {
    const key = e.key;
    if (key === 'Escape') {
      if (state.modalOpen) { closeAbout(); e.preventDefault(); return; }
      if (state.hotspot >= 0) { closeHotspot(); e.preventDefault(); return; }
      if (state.coverOpen) { enter(); e.preventDefault(); return; }
      return;
    }
    if (state.modalOpen || state.coverOpen) return;
    if (e.target && e.target.matches && e.target.matches('input, textarea, select')) return;
    if (key === 'ArrowLeft') { state.yaw -= rad(5); state.dirty = true; scheduleFrame(); e.preventDefault(); }
    else if (key === 'ArrowRight') { state.yaw += rad(5); state.dirty = true; scheduleFrame(); e.preventDefault(); }
    else if (key === 'ArrowUp') { state.pitch = clamp(state.pitch + rad(4), PITCH_MIN_RAD, PITCH_MAX_RAD); state.dirty = true; scheduleFrame(); e.preventDefault(); }
    else if (key === 'ArrowDown') { state.pitch = clamp(state.pitch - rad(4), PITCH_MIN_RAD, PITCH_MAX_RAD); state.dirty = true; scheduleFrame(); e.preventDefault(); }
    else if (key === '+' || key === '=') { state.fov = clamp(state.fov - 3, FOV_MIN, FOV_MAX); state.dirty = true; scheduleFrame(); e.preventDefault(); }
    else if (key === '-' || key === '_') { state.fov = clamp(state.fov + 3, FOV_MIN, FOV_MAX); state.dirty = true; scheduleFrame(); e.preventDefault(); }
    else if (key === 'r' || key === 'R') { resetView(); e.preventDefault(); }
    else if (key === ' ' || key === 'Spacebar') { toggleTour(); e.preventDefault(); }
    else if (key === '1' || key === '2' || key === '3' || key === '4' || key === '5') { if (ORDER[Number(key) - 1]) setScene(ORDER[Number(key) - 1]); e.preventDefault(); }
  }

  /* ------------------------------------------------------------------ */
  /* hotspot open / close                                                */
  /* ------------------------------------------------------------------ */
  function openHotspot(index) {
    if (!PANO[state.sceneId] || !PANO[state.sceneId].hotspots[index]) return;
    focusHotspot(index);
    setPanelCollapsed(false);
  }

  function closeHotspot() {
    state.hotspot = -1;
    $$('.hotspot', el.hotspots).forEach(function (b) { b.classList.remove('is-active'); });
    renderPanel(false);
  }

  /* ------------------------------------------------------------------ */
  /* event wiring                                                        */
  /* ------------------------------------------------------------------ */
  el.panel.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    if (action === 'collapse') {
      if (state.panelOpen) setPanelOpen(false);
      else setPanelCollapsed(true);
    }
    else if (action === 'more') setPanelOpen(true);
    else if (action === 'back') closeHotspot();
    else if (action === 'hotspot') openHotspot(Number(btn.getAttribute('data-index')));
    else if (action === 'hotspot-prev') openHotspot(Math.max(0, state.hotspot - 1));
    else if (action === 'hotspot-next') {
      const s = PANO[state.sceneId];
      openHotspot(Math.min(s.hotspots.length - 1, state.hotspot + 1));
    }
    else if (action === 'next') nextScene();
    else if (action === 'reset') resetView();
  });

  el.hotspots.addEventListener('click', function (e) {
    const btn = e.target.closest('.hotspot');
    if (!btn) return;
    const index = Number(btn.getAttribute('data-index'));
    openHotspot(index);
    if (!state.panelCollapsed) return;
    setPanelCollapsed(false);
  });

  el.chapters.addEventListener('click', function (e) {
    const sceneBtn = e.target.closest('[data-scene]');
    if (sceneBtn) {
      const id = sceneBtn.getAttribute('data-scene');
      if (id === state.sceneId) {
        closeHotspot();
        resetView();
      } else {
        setScene(id);
      }
      return;
    }
    const aboutBtn = e.target.closest('[data-action="about"]');
    if (aboutBtn) openAbout();
  });

  el.panelOpen.addEventListener('click', function () { setPanelCollapsed(false); });

  el.tourBtn.addEventListener('click', toggleTour);
  el.resetBtn.addEventListener('click', resetView);
  el.aboutBtn.addEventListener('click', openAbout);
  el.coverAboutBtn.addEventListener('click', openAbout);
  el.fsBtn.addEventListener('click', function () {
    if (!document.fullscreenElement) {
      (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen || function () {}).call(document.documentElement);
    } else {
      (document.exitFullscreen || document.webkitExitFullscreen || function () {}).call(document);
    }
  });

  el.enterBtn.addEventListener('click', function () { enter(); });
  $$('.cover-chapters [data-enter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      enter(btn.getAttribute('data-enter'));
    });
  });

  el.aboutClose.addEventListener('click', closeAbout);
  el.aboutBack.addEventListener('click', closeAbout);
  el.about.addEventListener('click', function (e) {
    if (e.target === el.about) closeAbout();
  });

  el.canvas.addEventListener('pointerdown', onPointerDown);
  el.canvas.addEventListener('pointermove', onPointerMove);
  el.canvas.addEventListener('pointerup', onPointerUp);
  el.canvas.addEventListener('pointercancel', onPointerUp);
  el.canvas.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('resize', function () { resizeCanvas(); requestRender(); });
  window.addEventListener('orientationchange', function () { window.setTimeout(function () { resizeCanvas(); requestRender(); }, 120); });

  /* ------------------------------------------------------------------ */
  /* boot                                                                */
  /* ------------------------------------------------------------------ */
  async function boot() {
    state.coverOpen = true;
    el.body.classList.add('cover-open');
    state.webgl = initGL();
    if (state.webgl) {
      resizeCanvas();
    } else {
      showFallback();
    }

    const requested = qs.get('scene');
    const coverHidden = qs.get('cover') === '0';
    const initial = PANO[requested] ? requested : (coverHidden ? ORDER[0] : 'huangshan');
    const panelHidden = qs.get('panel') === '0';
    const initialHotspot = qs.get('hotspot');
    const initialModal = qs.get('modal') === '1';
    const initialYaw = qs.get('yaw');
    const initialPitch = qs.get('pitch');
    const initialFov = qs.get('fov');

    if (coverHidden) {
      hideCover(true);
    }
    if (panelHidden) {
      setPanelCollapsed(true);
    }

    updateChapters();
    el.loader.classList.remove('is-hidden');

    const opts = {};
    if (initialYaw != null) opts.yaw = Number(initialYaw) || 0;
    if (initialPitch != null) opts.pitch = Number(initialPitch) || 0;
    if (initialFov != null) opts.fov = Number(initialFov) || 64;
    if (initialHotspot != null) opts.hotspot = initialHotspot;
    if (initialModal) opts.modal = true;

    await setScene(initial, Object.assign({ instant: true }, opts));

    el.loader.classList.add('is-hidden');
    el.body.classList.remove('env-loading');
    el.loader.addEventListener('transitionend', function () {
      el.loader.style.display = 'none';
    }, { once: true });
    window.setTimeout(function () {
      if (!el.loader.classList.contains('is-hidden')) return;
      el.loader.style.display = 'none';
    }, 900);

    // keep the cover title legible if the panorama is unusually bright
    if (!coverHidden) {
      state.coverOpen = true;
      el.body.classList.add('cover-open');
    }
    if (initialModal) openAbout();
    el.canvasReady = true;

    // preload the remaining images quietly after the first frame
    window.setTimeout(function () {
      ORDER.forEach(function (id) { if (id !== state.sceneId) loadImage(id).catch(function () {}); });
    }, 500);
  }

  // The favicon is intentionally omitted: this page is self-contained.
  boot().catch(function (err) {
    console.error(err);
    showFallback();
    el.loader.classList.add('is-hidden');
  });

})();
