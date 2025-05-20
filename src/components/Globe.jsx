import React, { useEffect, useRef } from 'react';
import { WebGLRenderer, Scene, AmbientLight, DirectionalLight, PerspectiveCamera, Mesh, SphereGeometry, MeshPhongMaterial, TextureLoader } from 'three';
import { TrackballControls } from 'three/examples/jsm/controls/TrackballControls.js';
import ThreeGlobe from 'three-globe';
import Globe from 'globe.gl';
import './GlobeComponent.css';

const GlobeComponent = () => {
    const globeContainerRef = useRef();

    useEffect(() => {
        const globeElement = globeContainerRef.current;
        const renderer = new WebGLRenderer();
       const { clientWidth, clientHeight } = globeElement;
        renderer.setSize(clientWidth, clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        globeElement.appendChild(renderer.domElement);

        const scene = new Scene();
        const camera = new PerspectiveCamera(75, clientWidth / clientHeight, 0.1, 1000);
        camera.position.z = 500;
        scene.add(new AmbientLight(0xcccccc, Math.PI));
        scene.add(new DirectionalLight(0xffffff, 0.6 * Math.PI));

        // Add base globe layer
const globe = new ThreeGlobe()
    .globeImageUrl('/img/earth-day.jpg')
    .bumpImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png');
scene.add(globe);

        // Add clouds
        const CLOUDS_IMG_URL = './clouds.png';
        const CLOUDS_ALT = 0.004;
        const CLOUDS_ROTATION_SPEED = -0.006;
        const clouds = new Mesh(new SphereGeometry(globe.getGlobeRadius() * (1 + CLOUDS_ALT), 75, 75));
        new TextureLoader().load(CLOUDS_IMG_URL, texture => {
            clouds.material = new MeshPhongMaterial({ map: texture, transparent: true });
        });
        scene.add(clouds);

        // Clouds rotation animation
        const rotateClouds = () => {
            clouds.rotation.y += CLOUDS_ROTATION_SPEED * Math.PI / 180;
            requestAnimationFrame(rotateClouds);
        };
        rotateClouds();

        // Camera controls
        const controls = new TrackballControls(camera, renderer.domElement);
        controls.minDistance = 101;
        controls.rotateSpeed = 5;
        controls.zoomSpeed = 0.8;

        const animate = () => {
            controls.update();
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };
        animate();

        const handleResize = () => {
    const { clientWidth, clientHeight } = globeElement;
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(clientWidth, clientHeight);
};

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
            globeElement.removeChild(renderer.domElement);
        };
    }, []);

   return (
  <div className="globe-wrapper">
  <div className="link-icon top-left">
    <a
      href="https://www.kayak.com/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <i className="fas fa-plane-departure"></i>
      <span>Kayak</span>
    </a>
  </div>

  <div className="link-icon bottom-left">
    <a
      href="https://www.booking.com/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <i className="fas fa-hotel"></i>
      <span>Booking.com</span>
    </a>
  </div>

  <div ref={globeContainerRef} className="globe-container" />

  <div className="link-icon top-right">
    <a
      href="https://www.lonelyplanet.com/places"
      target="_blank"
      rel="noopener noreferrer"
    >
      <i className="fas fa-map-marked-alt"></i>
      <span>Lonely Planet</span>
    </a>
  </div>

  <div className="link-icon bottom-right">
    <a
      href="https://www.expedia.com/Flights"
      target="_blank"
      rel="noopener noreferrer"
    >
      <i className="fas fa-plane"></i>
      <span>Expedia</span>
    </a>
  </div>
</div>

   )
};

export default GlobeComponent;
