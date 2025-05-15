import React, { useEffect, useRef } from 'react';
import { WebGLRenderer, Scene, AmbientLight, DirectionalLight, PerspectiveCamera, Mesh, SphereGeometry, MeshPhongMaterial, TextureLoader } from 'three';
import { TrackballControls } from 'three/examples/jsm/controls/TrackballControls.js';
import ThreeGlobe from 'three-globe';
import Globe from 'globe.gl';

const GlobeComponent = () => {
    const globeContainerRef = useRef();

    useEffect(() => {
        const globeElement = globeContainerRef.current;
        const renderer = new WebGLRenderer();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        globeElement.appendChild(renderer.domElement);

        const scene = new Scene();
        const camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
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
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
            globeElement.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={globeContainerRef} style={{ width: '100%', height: '100vh', overflow: 'hidden' }} />;
};

export default GlobeComponent;
