// Displace only the water, preserving the silhouette of the ship.
function animateOcean(canvas,button) {
 let frame, stopped=false, gl, start=0, last=0, time=0, visible=true;
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let paused=motion.matches || getLocal('still',false);
 const img=new Image();
 const hero=canvas.parentElement;
 function update() {
   button.title=paused?'播放海面动效':'暂停海面动效';
   button.setAttribute('aria-label',button.title);
   button.innerHTML=icon(paused?'play':'pause',16);
   hero.classList.toggle('running',!paused && visible && !document.hidden);
   cancelAnimationFrame(frame);
   if(!stopped && gl && !paused && visible && !document.hidden){start=performance.now(); frame=requestAnimationFrame(draw)}
 }
 function draw(t){
   if(t-last>=40){
    time+=(t-start)*.001;
    start=t;last=t;
    gl.uniform1f(gl.getUniformLocation(gl.program,'t'),time);
    gl.drawArrays(gl.TRIANGLES,0,3);
    canvas.style.opacity=1;
   }
   frame=requestAnimationFrame(draw)
 }
 function init(){
   if(stopped||paused||gl)return;
   try{
    const g=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'low-power'});
    if(!g)return;
    canvas.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);canvas.style.opacity=0;gl=null},{once:true});
    let w=Math.min(img.width,Math.max(1200,Math.round(innerWidth*1.3)));
    canvas.width=w;canvas.height=Math.round(w*img.height/img.width);
    g.viewport(0,0,canvas.width,canvas.height)
    const p=g.createProgram();
    const shader=(type,src)=>{let s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);g.attachShader(p,s)};
    shader(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 uv;void main(){uv=vec2(.5+.5*a.x,.5-.5*a.y);gl_Position=vec4(a,0.,1.);}');
    shader(g.FRAGMENT_SHADER,`precision highp float;
    varying vec2 uv;uniform sampler2D sea;uniform float t;
    void main(){
     vec2 q=uv*vec2(2.65,1.);
     vec2 v=q-vec2(2.016,.47);
     float x=dot(v,vec2(.794,-.608)), y=dot(v,vec2(.608,.794));
     float mask=smoothstep(.133,.20,abs(y)+max(0.,abs(x)-.43));
     float swell=sin(48.*q.y+17.*q.x+t*1.5+2.*sin(q.x*15.+t*.4));
     float cap=sin(107.*q.x-81.*q.y+t*2.0+1.8*swell);
     float run=smoothstep(-.42,-.82,x)*(1.-smoothstep(.2,.56,abs(y)));
     float u=sin(x*34.+abs(y)*16.+t*2.1);
     vec2 d=mask*vec2(.00058*(swell+.55*cap),.0017*(swell-.7*cap)) +run*vec2(-.0024,.004)*u;
     vec3 c=texture2D(sea,clamp(uv+d,0.,1.)).rgb;
     gl_FragColor=vec4(c*(1.+mask*(.032*cap+.035*swell)+.05*run*u),1.);
    }`.replace('smoothstep(-.42,-.82,x)','(1.-smoothstep(-.82,-.42,x))'));
    g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return;
    g.useProgram(p);g.program=p;
    g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
    const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
    g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,img);
    for(let p of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,p,g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);gl=g;update();
   }catch(e){canvas.hidden=true}
 }
 const vis=new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()});vis.observe(canvas);
 const change=()=>{paused=motion.matches||getLocal('still',false);update();if(!paused&&img.complete)init()};
 button.onclick=()=>{paused=!paused;putLocal('still',paused);update();if(!paused&&img.complete)init()};
 update();motion.addEventListener('change',change);document.addEventListener('visibilitychange',update);
 img.onload=init;img.src='ocean.jpg';
 return ()=>{stopped=true;cancelAnimationFrame(frame);motion.removeEventListener('change',change);document.removeEventListener('visibilitychange',update);vis.disconnect();gl?.getExtension('WEBGL_lose_context')?.loseContext()}
}
