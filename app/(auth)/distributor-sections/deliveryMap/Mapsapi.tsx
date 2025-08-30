import React, { useEffect } from "react";
import styles from "../../styles/MapsApi.module.css"; // Import your CSS module
import { Map, View } from "ol"; // Named imports
import "ol/ol.css"; // OpenLayers-ის სტილი
import OSM from "ol/source/OSM"; // OpenStreetMap-ს წყარო
import TileLayer from "ol/layer/Tile"; // Tile Layer
import { fromLonLat } from "ol/proj"; // კოორდინატების კონვერტაცია (longitude, latitude)
import Feature from "ol/Feature"; // Feature
import Point from "ol/geom/Point"; // პუნქტური გეომეტრია
import VectorLayer from "ol/layer/Vector"; // მარკერის და სხვა ობიექტების დამატება
import VectorSource from "ol/source/Vector"; // ვექტორული წყარო
import LineString from "ol/geom/LineString"; // ხაზის შექმნა

type MapData = {
  id: string;
  address: string;
  coordinats: [number, number];
};

type Props = {
  data1: MapData[];
  index: number;
};

const Mapsapi = ({ index, data1 }: Props) => {
  // Map initialization and effects only run when index or coordinates change.
  useEffect(() => {
    // Map configuration
    const map = new Map({
      target: "map", // div-ის id
      layers: [
        new TileLayer({
          source: new OSM(), // OpenStreetMap-ს წყარო
        }),
      ],
      view: new View({
        center: fromLonLat(data1[index].coordinats), // Coordinates of the selected address
        zoom: 16, // zoom level
      }),
    });

    // Marker
    const marker = new Feature({
      geometry: new Point(fromLonLat(data1[index].coordinats)), // Marker coordinates
    });

    // Line (if required, this could represent some route)
    const line = new Feature({
      geometry: new LineString([fromLonLat(data1[index].coordinats), fromLonLat(data1[index].coordinats)]),
    });

    const vectorSource = new VectorSource({
      features: [marker, line],
    });

    // Vector layer (for markers and lines)
    const vectorLayer = new VectorLayer({
      source: vectorSource,
    });

    map.addLayer(vectorLayer); // Adding the vector layer to the map

    return () => {
      map.setTarget('undefined'); // Clean up map instance on unmount
    };
  }, [data1, index]); // Only re-run when index or data1 change

  return (
    <div id="map" className={styles.map} style={{ height: "300px", width: "300px" }}>
      <h1 className={styles.h1}>{data1[index].address}</h1>
    </div>
  );
};

export default Mapsapi;
