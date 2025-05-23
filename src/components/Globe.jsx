import React, { useEffect, useRef } from 'react';
import {
  WebGLRenderer, Scene, AmbientLight, DirectionalLight, PerspectiveCamera,
  Mesh, SphereGeometry, MeshPhongMaterial, TextureLoader, Raycaster, Vector2
} from 'three';
import { TrackballControls } from 'three/examples/jsm/controls/TrackballControls.js';
import ThreeGlobe from 'three-globe';
import './GlobeComponent.css';

const GlobeComponent = () => {
  const globeContainerRef = useRef(); // NOTE: Ref used to access the DOM node to attach the Three.js canvas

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
    scene.add(new AmbientLight(0xcccccc, Math.PI)); // NOTE: Ambient light for overall soft lighting
    scene.add(new DirectionalLight(0xffffff, 0.6 * Math.PI)); // NOTE: Directional light for shadow and depth

    const globe = new ThreeGlobe()
      .globeImageUrl('/img/earth-day.jpg'); // NOTE: Applies a base Earth texture to the globe
      // .bumpImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png');
    scene.add(globe);

    // NOTE: Adds rotating cloud layer above the globe
    const CLOUDS_IMG_URL = './clouds.png';
    const CLOUDS_ALT = 0.004;
    const CLOUDS_ROTATION_SPEED = -0.006;
    const clouds = new Mesh(
      new SphereGeometry(globe.getGlobeRadius() * (1 + CLOUDS_ALT), 75, 75)
    );
    new TextureLoader().load(CLOUDS_IMG_URL, texture => {
      clouds.material = new MeshPhongMaterial({ map: texture, transparent: true });
    });
    scene.add(clouds);

    const rotateClouds = () => {
      clouds.rotation.y += (CLOUDS_ROTATION_SPEED * Math.PI) / 180;
      requestAnimationFrame(rotateClouds); // NOTE: Keeps clouds spinning continuously
    };
    rotateClouds();

    // NOTE: Adds camera control with mouse (rotate, zoom, pan)
    const controls = new TrackballControls(camera, renderer.domElement);
    controls.minDistance = 101;
    controls.rotateSpeed = 5;
    controls.zoomSpeed = 0.8;

    // NOTE: Animation loop renders the scene continuously
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // NOTE: Handles window resizing to keep globe properly scaled
    const handleResize = () => {
      const { clientWidth, clientHeight } = globeElement;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // === CLICK EVENT SETUP ===
    // NOTE: Converts mouse click to 3D coordinates to identify clicked point on globe
    const raycaster = new Raycaster();
    const mouse = new Vector2();

    const onClick = async (event) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      mouse.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObject(globe);

      if (intersects.length > 0) {
        const point = intersects[0].point;
        const radius = globe.getGlobeRadius();

        // NOTE: Converts 3D point into geographic coordinates
        const lat = 90 - (Math.acos(point.y / radius) * 180) / Math.PI;
        const lng = ((Math.atan2(point.z, point.x) * 180) / Math.PI + 180) % 360 - 180;

        reverseGeocode(lat, lng); // NOTE: Triggers Geoapify API call to get location info
      }
    };

    renderer.domElement.addEventListener('click', onClick);

    // === REVERSE GEOCODING FUNCTION ===
    const reverseGeocode = async (lat, lon) => {
      try {
        const apiKey = '2559c6f9447542b58b3023489b3e1f9f'; // NOTE: Geoapify API Key
        const res = await fetch(
          `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&apiKey=${apiKey}`
        );
        const data = await res.json();

        if (data.features.length > 0) {
          const props = data.features[0].properties;
          const city = props.city || props.town || props.village || props.county || 'Unknown City';
          const country = props.country || 'Unknown Country';

          alert(`You clicked on: ${city}, ${country}`); // NOTE: Displays location found
        } else {
          alert('Location not found');
        }
      } catch (err) {
        console.error('Geocoding failed', err);
        alert('Geocoding failed');
      }
    };

    // === CLEANUP ===
    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', onClick);
      globeElement.removeChild(renderer.domElement); // NOTE: Clean up DOM and event listeners
    };
  }, []);

  return (
    <div className="globe-wrapper">
      {/* NOTE: Travel link icons (positioned with CSS) */}
      <div className="link-icon top-left">
        <a href="https://www.kayak.com/" target="_blank" rel="noopener noreferrer">
          <i className="fas fa-plane-departure"></i>
          <span>Kayak</span>
        </a>
      </div>

      <div className="link-icon bottom-left">
        <a href="https://www.booking.com/" target="_blank" rel="noopener noreferrer">
          <i className="fas fa-hotel"></i>
          <span>Booking.com</span>
        </a>
      </div>

      {/* NOTE: The actual globe canvas mounts to this element */}
      <div ref={globeContainerRef} className="globe-container" />

      <div className="link-icon top-right">
        <a href="https://www.lonelyplanet.com/places" target="_blank" rel="noopener noreferrer">
          <i className="fas fa-map-marked-alt"></i>
          <span>Lonely Planet</span>
        </a>
      </div>

      <div className="link-icon bottom-right">
        <a href="https://www.expedia.com/Flights" target="_blank" rel="noopener noreferrer">
          <i className="fas fa-plane"></i>
          <span>Expedia</span>
        </a>
      </div>
    </div>
  );
};

export default GlobeComponent;
