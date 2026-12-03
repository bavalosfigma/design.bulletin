import * as THREE from "three";

/** Low-resolution volumetric cloud pass (from butterflydemo clouds.js). */
export function createCloudSky(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
  const target = new THREE.WebGLRenderTarget(1, 1, {
    depthBuffer: false,
    stencilBuffer: false,
  });
  const material = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { uTime: { value: 0 }, uAspect: { value: 2 } },
    vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform float uAspect;
      float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
      float noise(vec3 p){
        vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
      float fbm(vec3 p){float v=0.;float a=.53;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec3(13.1,7.7,5.3);a*=.48;}return v;}
      float density(vec3 p,vec2 uv){
        vec3 wind=vec3(uTime*.085,uTime*.009,uTime*.018);
        vec3 q=p*.52+wind;
        q+=.28*vec3(noise(q*.8+uTime*.012),noise(q*.7+9.),noise(q*.9+4.));
        float body=fbm(q);
        float lowerBank=(1.-smoothstep(.05,.53,uv.y))*.13;
        float clearing=exp(-dot((uv-vec2(.57,.64))*vec2(2.8,2.6),(uv-vec2(.57,.64))*vec2(2.8,2.6)))*.20;
        return smoothstep(.54,.76,body+lowerBank-clearing)*1.35;
      }
      void main(){
        vec2 uv=vUv;
        vec3 rd=normalize(vec3((uv-.5)*vec2(uAspect,1.)*1.32,1.));
        vec3 blue=mix(vec3(.12,.36,.55),vec3(.055,.255,.46),smoothstep(0.,1.,uv.y));
        float sunGlow=pow(max(0.,1.-length((uv-vec2(.14,.95))*vec2(uAspect*.5,.8))),4.);
        blue+=vec3(.10,.09,.065)*sunGlow;
        vec3 accum=vec3(0.);float trans=1.;
        vec3 lightDir=normalize(vec3(-.65,.8,-.6));
        for(int i=0;i<26;i++){
          float distance=4.+float(i)*.43;
          vec3 p=rd*distance+vec3(2.1,1.3,0.);
          float d=density(p,uv);
          if(d>.005){
            float shade=density(p+lightDir*.62,uv);
            float sunlight=exp(-shade*2.7);
            vec3 shadeColor=vec3(.52,.56,.68);
            vec3 litColor=vec3(1.04,1.01,1.02);
            vec3 light=mix(shadeColor,litColor,sunlight);
            float alpha=1.-exp(-d*.43*1.15);
            accum+=trans*alpha*light;
            trans*=1.-alpha;
            if(trans<.025)break;
          }
        }
        vec3 color=blue*trans+accum;
        color=mix(color,vec3(.51,.64,.77),.035);
        gl_FragColor=vec4(color,1.);
      }`,
  });
  const pass = new THREE.Scene();
  pass.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
  const camera = new THREE.Camera();
  scene.background = target.texture;
  let lastWidth = 0;
  let lastHeight = 0;
  return {
    render(time: number, width: number, height: number) {
      const scale = width < 700 ? 0.45 : 0.55;
      const w = Math.max(1, Math.round(width * scale));
      const h = Math.max(1, Math.round(height * scale));
      if (w !== lastWidth || h !== lastHeight) {
        target.setSize(w, h);
        lastWidth = w;
        lastHeight = h;
      }
      material.uniforms.uTime!.value = time;
      material.uniforms.uAspect!.value = width / height;
      renderer.setRenderTarget(target);
      renderer.render(pass, camera);
      renderer.setRenderTarget(null);
    },
  };
}