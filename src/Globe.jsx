import React, { useEffect, useRef } from 'react';
import Globe from 'globe.gl';

const GlobeComponent = () => {
    const globeRef = useRef();

    useEffect(() => {
        const globe = Globe()(globeRef.current);
        
        // Set globe options
        globe
            .globeImageUrl('//unpkg.com/three-globe/example/img/earth-dark.jpg')
            .backgroundImageUrl('//unpkg.com/three-globe/example/img/night-sky.png')
            .width(window.innerWidth)
            .height(window.innerHeight);
        
        // Add sample location data (replace with real data later)
        globe.pointsData([
            { lat: 48.8566, lng: 2.3522, name: 'Paris' },
            { lat: 40.7128, lng: -74.0060, name: 'New York' },
            { lat: -33.8688, lng: 151.2093, name: 'Sydney' }
        ])
        .pointAltitude(0.02)
        .pointColor(() => '#ff5722')
        .onPointClick((point) => {
            alert(`You clicked on ${point.name}`);
        });

    }, []);

    return <div ref={globeRef} />;
};

export default GlobeComponent;