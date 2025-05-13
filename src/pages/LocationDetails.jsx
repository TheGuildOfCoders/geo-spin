import React from 'react';
import { useParams } from 'react-router-dom';

function LocationDetails() {
    const { id } = useParams();
    return <h1>Details for Location ID: {id}</h1>;
}

export default LocationDetails;