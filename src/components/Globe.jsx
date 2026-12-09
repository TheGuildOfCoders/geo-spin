import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {WebGLRenderer,Scene,AmbientLight,DirectionalLight,PerspectiveCamera,Raycaster,Vector2} from 'three';
import {TrackballControls} from 'three/examples/jsm/controls/TrackballControls.js';
import ThreeGlobe from 'three-globe';
import SaveDestination from './SaveDestination';
import {findLocation} from '../api/weather';
export default function Globe(){
 const host=useRef(null);const [place,setPlace]=useState(null);const [status,setStatus]=useState('Drag to rotate · Click a destination');const [failed,setFailed]=useState(false);
 useEffect(()=>{const el=host.current;let renderer;try{renderer=new WebGLRenderer({antialias:true,alpha:true})}catch{setFailed(true);return}let alive=true,frame,request;renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));el.appendChild(renderer.domElement);
 const scene=new Scene(),camera=new PerspectiveCamera(50,1,.1,1500);camera.position.z=330;scene.add(new AmbientLight(0xffffff,Math.PI));const light=new DirectionalLight(0xffffff,Math.PI*.7);light.position.set(1,1,2);scene.add(light);
 const globe=new ThreeGlobe().globeImageUrl(import.meta.env.BASE_URL+'earth-blue-marble.jpg');scene.add(globe);
 const controls=new TrackballControls(camera,renderer.domElement);controls.minDistance=125;controls.maxDistance=650;controls.rotateSpeed=3;controls.noPan=true;
 const resize=()=>{const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();controls.handleResize()};const observer=new ResizeObserver(resize);observer.observe(el);resize();
 const animate=()=>{if(!alive)return;controls.update();renderer.render(scene,camera);frame=requestAnimationFrame(animate)};animate();
 const ray=new Raycaster(),mouse=new Vector2();let start;
 const down=e=>{start=[e.clientX,e.clientY]};
 const click=async e=>{if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>6)return;const b=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(mouse,camera);const hit=ray.intersectObject(globe,true)[0];if(!hit)return;const p=globe.toGeoCoords(hit.point);request?.abort();request=new AbortController();setStatus('Finding destination…');setPlace(null);try{const result=await findLocation({lat:p.lat,lon:p.lng},request.signal);if(alive&&!request.signal.aborted){setPlace(result);setStatus('Destination selected')}}catch(err){if(alive&&err.name!=='AbortError')setStatus(err.message)}};
 renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointerup',click);
 return()=>{alive=false;request?.abort();cancelAnimationFrame(frame);observer.disconnect();controls.dispose();renderer.domElement.removeEventListener('pointerdown',down);renderer.domElement.removeEventListener('pointerup',click);scene.traverse(o=>{o.geometry?.dispose();const materials=Array.isArray(o.material)?o.material:[o.material];materials.filter(Boolean).forEach(m=>{Object.values(m).forEach(v=>{if(v?.isTexture)v.dispose()});m.dispose()})});renderer.dispose();renderer.domElement.remove()};
 },[]);
 return <div className="globe-wrapper"><div ref={host} className="globe-container" aria-hidden="true"/>{failed&&<p>3D globe unavailable. Use the destination search instead.</p>}<p className="globe-status" role="status">{status}</p>{place&&<div className="destination-panel"><strong>{place.name||place.country}</strong><SaveDestination name={place.name||place.city||place.country}/><Link to={'/search/'+encodeURIComponent(place.city||place.name||place.country)+'/weather'}>Explore destination →</Link></div>}</div>
}
