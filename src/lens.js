import * as T from 'three'
import {visuals} from './visuals.js'

// Ultra uses linear HDR until the last pass. Depth gates the heat haze and
// contact shading so neither is painted over the steering wheel or the sky.
export function lens(renderer,scene,camera){
 const size=new T.Vector2(),view=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const light=new T.Vector3(-1,.85,-.6).normalize()
 let frame
 const uniforms={
   image:{value:null},depthMap:{value:null},pixel:{value:new T.Vector2()},
   sunUV:{value:new T.Vector2()},nearPlane:{value:0},farPlane:{value:0},
   speed:{value:0},dry:{value:1},clock:{value:0},exhaust:{value:0}
 }
 const pass=new T.ShaderMaterial({
   uniforms,depthTest:false,depthWrite:false,
   vertexShader:`varying vec2 v;
     void main(){ v=uv;gl_Position=vec4(position.xy,0.,1.); }`,
   fragmentShader:`
   varying vec2 v;
   uniform sampler2D image,depthMap;
   uniform vec2 pixel,sunUV;
   uniform float speed,dry,clock,nearPlane,farPlane,exhaust;
   float depth(vec2 uv){
     return nearPlane*farPlane/(farPlane-texture2D(depthMap,uv).x*(farPlane-nearPlane));
   }
   void main(){
     vec2 uv=v,d=v-.5;
     float z=depth(v);
     float heat=smoothstep(34.,90.,z)*(1.-smoothstep(250.,460.,z))*(1.-smoothstep(.015,.1,abs(d.y)));
     float plume=exhaust*exp(-dot((d+vec2(0.,.17))*vec2(17.,10.),(d+vec2(0.,.17))*vec2(17.,10.)));
     uv.y+=dry*(heat+plume)*pixel.y*.74*sin(uv.x*171.+clock*7.)*sin(uv.y*234.+clock*11.);
     vec3 c=texture2D(image,uv).rgb;
     float blur=speed*smoothstep(.28,.66,length(d))*.023;
     if(blur>0.){
       for(int i=1;i<=4;i++)c+=texture2D(image,uv-d*blur*float(i)*.25).rgb;
       c*=.2;
     }
     if(z<46.){
       float shade=0.;
       for(int i=0;i<6;i++){
         float a=float(i)*1.0472;
         vec2 delta=pixel*vec2(cos(a),sin(a))*clamp(42./z,2.,9.);
         float stepZ=z-depth(v+delta);
         shade+=smoothstep(.018,.11,stepZ)*(1.-smoothstep(.13,.64,stepZ));
       }
       c*=1.-.057*shade;
     }
     if(dry>.5&&all(greaterThan(sunUV,vec2(0.)))&&all(lessThan(sunUV,vec2(1.)))&&depth(sunUV)>1000.){
       float glare=.11*exp(-length(uv-sunUV)*6.);
       float ghost=.034*(1.-smoothstep(.034,.055,length(d+(sunUV-.5)*.75)));
       c+=vec3(1.,.7,.38)*(glare+ghost);
     }
     gl_FragColor=vec4(c,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`
 })
 view.add(new T.Mesh(new T.PlaneGeometry(2,2),pass))
 return (dt,p,seat)=>{
   if(visuals.quality!==3||!renderer.extensions.has('EXT_color_buffer_float')){
     if(frame){frame.dispose();frame=null}
     renderer.render(scene,camera);return
   }
   renderer.getDrawingBufferSize(size)
   if(!frame){
     frame=new T.WebGLRenderTarget(size.x,size.y,{type:T.HalfFloatType,samples:2,depthTexture:new T.DepthTexture(size.x,size.y)})
     uniforms.image.value=frame.texture;uniforms.depthMap.value=frame.depthTexture
   }
   frame.setSize(size.x,size.y)
   uniforms.pixel.value.set(1/size.x,1/size.y)
   uniforms.nearPlane.value=camera.near;uniforms.farPlane.value=camera.far
   uniforms.clock.value+=dt;uniforms.dry.value=1-visuals.weather
   uniforms.speed.value=Math.min(1,Math.max(0,(p.v-28)/56))
   uniforms.exhaust.value=seat?0:uniforms.speed.value
   const point=light.clone().multiplyScalar(1500).add(camera.position).project(camera)
   uniforms.sunUV.value.set(point.z>1?-1:point.x*.5+.5,point.y*.5+.5)
   renderer.setRenderTarget(frame);renderer.render(scene,camera)
   renderer.setRenderTarget(null);renderer.render(view,ortho)
 }
}
