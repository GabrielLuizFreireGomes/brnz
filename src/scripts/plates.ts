// Varredura de um perfil chanfrado pelas mesmas linhas centrais de BrnzLogo.svg.
type Point = [number, number, number, number];
function wordmark() {
  const data: number[] = [];
  const tau = Math.PI * 2;
  const arc = (cx: number, cy: number, start: number, end: number, n: number): Point[] =>
    Array.from({ length: n + 1 }, (_, i) => {
      const a = start + ((end - start) * i) / n;
      return [cx + 45 * Math.cos(a), cy + 45 * Math.sin(a), Math.cos(a), Math.sin(a)];
    });
  // x,y e deslocamento da borda. A junção do Z conserva as duas quinas em bisel.
  const m = (Math.hypot(70, 90) + 70) / 90;
  const parts: [number, Point[]][] = [
    [
      0,
      [
        [10, 0, -1, 0],
        [10, 100, -1, 0],
      ],
    ],
    [0, arc(55, 100, Math.PI, 3 * Math.PI, 124)],
    [1, [[135, 150, -1, 0], ...arc(180, 100, Math.PI, 1.5 * Math.PI, 40)]],
    [2, [[215, 150, -1, 0], ...arc(260, 100, Math.PI, tau, 70), [305, 150, 1, 0]]],
    [
      3,
      [
        [335, 55, 0, -1],
        [410, 55, m, -1],
        [340, 145, m, -1],
        [415, 145, 0, -1],
      ],
    ],
  ];
  const pow = (n: number, p: number) => Math.sign(n) * Math.abs(n) ** p;
  const edges = 28;
  for (const [letter, line] of parts) {
    const pivot = [55, 158, 260, 375][letter];
    const rings = line.map(([x, y, dx, dy]) =>
      Array.from({ length: edges }, (_, i) => {
        const a = (i / edges) * tau,
          c = Math.cos(a),
          s = Math.sin(a);
        const offset = 10 * pow(c, 0.59);
        const nx = pow(c, 1.41),
          nz = pow(s, 1.41);
        return [
          x + dx * offset - 210,
          78 - y - dy * offset,
          15 * pow(s, 0.6),
          dx * nx,
          -dy * nx,
          nz,
          pivot - 210,
          letter,
        ];
      }),
    );
    for (let j = 1; j < rings.length; j++) {
      let a = rings[j - 1],
        b = rings[j];
      if (letter === 3) {
        // A quina compartilha posição, mas cada trecho reflete a luz na sua direção.
        const dx = line[j][0] - line[j - 1][0],
          dy = line[j][1] - line[j - 1][1];
        const d = Math.hypot(dx, dy);
        const shade = (vertices: number[][]) =>
          vertices.map((v, i) => {
            const n = pow(Math.cos((i / edges) * tau), 1.41);
            return [...v.slice(0, 3), (n * dy) / d, (n * dx) / d, ...v.slice(5)];
          });
        a = shade(a);
        b = shade(b);
      }
      for (let i = 0; i < edges; i++) {
        const k = (i + 1) % edges;
        data.push(...a[i], ...b[i], ...a[k], ...b[i], ...b[k], ...a[k]);
      }
    }
    if (line.length > 100) continue;
    for (const end of [0, line.length - 1]) {
      const [x, y] = line[end],
        [x2, y2] = line[end === 0 ? 1 : end - 1];
      const cap = (i: number) => [...rings[end][i].slice(0, 3), x - x2, y2 - y, 0, pivot - 210, letter];
      for (let i = 1; i < edges - 1; i++) data.push(...cap(0), ...cap(i), ...cap(i + 1));
    }
  }
  return new Float32Array(data);
}

const vertex = `#version 300 es
in vec3 position;
in vec3 normal;
in vec2 glyph;
uniform vec4 pose;
uniform vec2 projection;
out vec3 N;
out vec3 P;
mat2 rotate(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void main(){
 float t=pose.x;
 float beat=clamp((t-glyph.y*.145)/1.65,0.,1.);
 float travel=pow(1.-beat,3.);
 float wave=sin(beat*3.14159);
 float scroll=pose.w;
 float turn=-1.05*travel+.23*wave+pose.y*.14+scroll*(glyph.y-1.5)*.35;
 float tilt=.12+pose.z*.19-.68*travel+.16*wave;
 vec3 v=position;
 vec3 n=normalize(normal);
 v.x-=glyph.x;
 v.xz=rotate(turn)*v.xz;n.xz=rotate(turn)*n.xz;
 v.yz=rotate(tilt)*v.yz;n.yz=rotate(tilt)*n.yz;
 v.x+=glyph.x;
 v.y+=(-28.+glyph.y*14.)*travel+sin(beat*6.283)*6.+scroll*scroll*(glyph.y-1.5)*30.;
 v.z+=wave*33.;
 v.xz=rotate(.045*pose.y)*v.xz;n.xz=rotate(.045*pose.y)*n.xz;
 P=v;N=n;
 float w=1.-v.z/1300.;
 gl_Position=vec4(v.xy*projection,-v.z/360.,w);
}`;
const fragment = `#version 300 es
precision highp float;
in vec3 P;
in vec3 N;
uniform vec4 pose;
out vec4 color;
float stripe(float x,float k,float d){float g=(x-k)/d;return exp(-g*g);}
void main(){
 vec3 n=normalize(N);
 vec3 eye=normalize(vec3(0.,30.,650.)-P);
 vec3 r=reflect(-eye,n);
 float t=pose.x;
 float sweep=smoothstep(.15,4.5,t);
 float u=P.x*.003+P.y*.004+r.y*.62+r.x*.53+pose.y*.17+pose.z*.1;
 float shine=stripe(u,-1.7+3.6*sweep,.23);
 float ridges=.5+.5*cos(6.283*(u+.14));
 float side=pow(1.-abs(dot(n,eye)),1.3);
 vec3 blue=vec3(.038,.079,.48);
 vec3 c=mix(blue,vec3(.19,.34,1.),ridges);
 c+=vec3(.22,.29,.27)*stripe(u,.23,.32);
 c+=vec3(.59,.63,.4)*(stripe(u,-.62,.14)+stripe(u,.41,.14)+stripe(u,1.03,.19));
 c+=vec3(.45,.52,.42)*stripe(u,-.41,.025);
 c*=.87+.13*cos(u*22.);
 c+=vec3(.20,.28,.42)*side;
 c+=vec3(.72,.78,1.)*pow(side,4.);
 c+=vec3(.55,.65,.68)*shine;
 float rib=.5+.5*cos(P.z*4.);
 c+=vec3(.17,.18,.24)*rib*side;
 c+=vec3(.24,.25,.26)*stripe(abs(r.y),.62,.045);
 c+=.022*(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.54)-.5);
 color=vec4(c,1.);
}`;

export function createMark(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [kind, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(kind)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const vertices = wordmark();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  for (const [name, num, offset] of [
    ['position', 3, 0],
    ['normal', 3, 12],
    ['glyph', 2, 24],
  ] as const) {
    const id = gl.getAttribLocation(program, name);
    gl.vertexAttribPointer(id, num, gl.FLOAT, false, 32, offset);
    gl.enableVertexAttribArray(id);
  }
  const pose = gl.getUniformLocation(program, 'pose'),
    projection = gl.getUniformLocation(program, 'projection');
  return (time: number, x: number, y: number, scroll: number) => {
    const w = canvas.width,
      h = canvas.height,
      scale = Math.min(w / 240, h / 107);
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(pose, time, x, y, scroll);
    gl.uniform2f(projection, scale / w, scale / h);
    gl.drawArrays(gl.TRIANGLES, 0, vertices.length / 8);
  };
}
