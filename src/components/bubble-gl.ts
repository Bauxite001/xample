/**
 * Draws one soap bubble on a canvas: a clean room curved inside it, a thin-film rainbow, window
 * reflections, and the pop. Outside the bubble is either see-through (the opening, with the wordmark
 * behind the canvas) or a dirty room.
 */
const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uRes, uC, uPopAt, uCleanS, uDirtyS, uPrevS;
uniform float uR, uT, uWob, uPop, uSolid, uMix, uFull;
uniform sampler2D uClean, uDirty, uPrev;
float hash(float n){ return fract(sin(n*91.345)*47453.5453); }
vec2 cover(vec2 p, vec2 s){ float k=max(uRes.x/s.x,uRes.y/s.y); return (p-uRes*.5)/(s*k)+.5; }
vec3 film(vec2 n, float z){
  float f=sin(n.x*3.1+uT*.7+sin(n.y*4.3+uT*.5)*1.3)+sin(n.y*5.2-uT*.6+sin(n.x*3.7+1.)*1.6);
  float th=330.+190.*(n.y*.5+.5)+70.*f;
  float ph=2.66*th*sqrt(1.-(1.-z*z)/1.77);
  vec3 c=.5+.5*cos(6.28318*ph/vec3(640.,535.,450.));
  return mix(vec3(dot(c,vec3(.333))),c,.8);
}
float pane(vec2 n, float z, vec2 c, float s, float a, float flip){
  vec2 q=n*flip/(z+.42)-c; q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;
  float w=.03; vec2 e=smoothstep(vec2(s),vec2(s-w),abs(q)*vec2(1.,.72));
  vec2 b=smoothstep(vec2(.012),vec2(.03),abs(q));
  return e.x*e.y*b.x*b.y;
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec4 outside=vec4(0.);
  if(uSolid>.5) outside=vec4(mix(texture(uPrev,cover(p,uPrevS)).rgb,texture(uDirty,cover(p,uDirtyS)).rgb,uMix),1.);
  vec2 d=p-uC; float ang=atan(d.y,d.x);
  float R=max(uR*(1.+uWob*(.55*sin(2.*ang+uT*5.2)+.3*sin(3.*ang-uT*6.7)+.15*sin(5.*ang+uT*8.))),.001);
  vec2 n=d/R; float r=length(n);
  // a soft shadow under the bubble
  vec2 sd=(p-uC-vec2(0.,R*.16))/R; float sh=(1.-smoothstep(.55,1.28,length(sd)))*.20*step(.5,uR)*(1.-uFull);
  outside=vec4(mix(outside.rgb,vec3(.22,.02,.26),sh)*max(outside.a,0.),max(outside.a,sh));
  if(uSolid<.5) outside.rgb=vec3(.22,.02,.26)*outside.a;

  float aa=1.6/R, inside=1.-smoothstep(1.-aa,1.+aa,r);
  vec4 col=outside;
  if(inside>0.&&uR>.5){
    float rc=min(r,.9995), z=sqrt(1.-rc*rc);
    // small bubble: the whole room bent into it. Big bubble: the room at full size.
    float img=uCleanS.x/uCleanS.y;
    vec2 lens=.5+(n/max(r,1e-4))*asin(rc)/1.5708*vec2(.56/max(img,1.),.56*min(img,1.));
    vec2 flat_=cover(p,uCleanS);
    vec3 c=texture(uClean,clamp(mix(lens,flat_,uFull),0.,1.)).rgb;
    float gone=0.; vec2 q=p-uPopAt;
    // the pop: a hole that tears across the film
    float maxd=length(uRes)*1.05, hole=uPop*maxd, qa=atan(q.y,q.x);
    float tear=length(q)-hole*(1.+.035*sin(qa*9.+1.)+.02*sin(qa*23.));
    if(uPop>0.) gone=1.-smoothstep(-1.,2.,tear);
    float keep=1.-gone;
    float F=pow(1.-z,2.2);
    vec3 fc=film(n,z)*.55+.45;
    float show=mix(1.,.55,uFull);
    c=mix(c,fc,clamp((.07+.62*F)*show,0.,.92)*keep);
    c*=1.-.20*smoothstep(.93,1.,r)*keep;
    float w=pane(n,z,vec2(-.78,-.80),.26,.5,1.)*.92+pane(n,z,vec2(-.85,-.80),.20,.5,-1.)*.30;
    c=mix(c,vec3(1.),w*keep*(1.-uFull));
    // rolled-up edge of the tearing film
    if(uPop>0.){ float e=exp(-abs(tear)/(uRes.y*.012))*(1.-uPop); c=mix(c,film(q/uRes.y*2.,.6)*.5+.6,e*.85); }
    col=mix(outside,vec4(c,1.),inside);
  }
  // droplets
  if(uPop>0.&&uPop<1.){
    for(int i=0;i<46;i++){
      float f=float(i), a=hash(f)*6.283, sp=.25+.9*hash(f+7.); float t=uPop;
      vec2 c=uPopAt+vec2(cos(a),sin(a)*.8)*sp*uRes.y*(1.-pow(1.-t,2.2))+vec2(0.,t*t*uRes.y*.10);
      float s=uRes.y*(.006+.021*pow(hash(f+3.),2.))*(1.-t*t); float k=length(p-c)/max(s,.01);
      if(k<1.){ vec2 m=(p-c)/s; float g=smoothstep(1.,.8,k); vec3 dc=mix(col.rgb*.92+.06,film(m,sqrt(1.-k*k))*.5+.5,.45+.5*k*k); dc*=1.-.28*smoothstep(.75,1.,k); dc+=smoothstep(.35,.1,length(m+.38)); col.rgb=mix(col.rgb,dc,g*.9); }
    }
  }
  o=vec4(col.rgb,col.a);
}`;

export type BubbleState = { x: number; y: number; r: number; wobble: number; full: number; pop: number; mix: number };
type Tex = { tex: WebGLTexture; w: number; h: number };

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });

export class BubbleGL {
  private gl: WebGL2RenderingContext;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private cache = new Map<string, Promise<Tex>>();
  private slots: Record<"clean" | "dirty" | "prev", Tex | null> = { clean: null, dirty: null, prev: null };
  private dpr = 1;
  popAt: [number, number] | null = null;

  constructor(private canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) throw new Error("WebGL2 is not available");
    this.gl = gl;
    const make = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "Shader error");
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    for (const n of ["uRes", "uC", "uPopAt", "uCleanS", "uDirtyS", "uPrevS", "uR", "uT", "uWob", "uPop", "uSolid", "uMix", "uFull", "uClean", "uDirty", "uPrev"]) {
      this.u[n] = gl.getUniformLocation(prog, n);
    }
    gl.uniform1i(this.u.uClean, 0);
    gl.uniform1i(this.u.uDirty, 1);
    gl.uniform1i(this.u.uPrev, 2);
    this.resize();
  }

  resize() {
    this.dpr = Math.min(devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(this.canvas.clientWidth * this.dpr);
    this.canvas.height = Math.round(this.canvas.clientHeight * this.dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  room(src: string): Promise<Tex> {
    let hit = this.cache.get(src);
    if (!hit) {
      hit = load(src).then((img) => {
        const gl = this.gl;
        const tex = gl.createTexture()!;
        gl.activeTexture(gl.TEXTURE3);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        return { tex, w: img.naturalWidth, h: img.naturalHeight };
      });
      this.cache.set(src, hit);
    }
    return hit;
  }

  use(slot: "clean" | "dirty" | "prev", tex: Tex | null) {
    this.slots[slot] = tex;
  }

  /** Radius at which a bubble centred on x, y hides every corner. */
  coverRadius(x: number, y: number) {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    return Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 1.16;
  }

  draw(s: BubbleState, time: number) {
    const { gl, u, dpr, slots } = this;
    if (!slots.clean) return;
    const bind = (unit: number, t: Tex | null, size: string) => {
      const use = t ?? slots.clean!;
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, use.tex);
      gl.uniform2f(u[size], use.w, use.h);
    };
    bind(0, slots.clean, "uCleanS");
    bind(1, slots.dirty, "uDirtyS");
    bind(2, slots.prev, "uPrevS");
    const at = this.popAt ?? [s.x, s.y];
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform2f(u.uC, s.x * dpr, s.y * dpr);
    gl.uniform2f(u.uPopAt, at[0] * dpr, at[1] * dpr);
    gl.uniform1f(u.uR, s.r * dpr);
    gl.uniform1f(u.uT, time);
    gl.uniform1f(u.uWob, s.wobble);
    gl.uniform1f(u.uFull, s.full);
    gl.uniform1f(u.uPop, s.pop);
    gl.uniform1f(u.uMix, s.mix);
    gl.uniform1f(u.uSolid, slots.dirty ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
