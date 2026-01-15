"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  Autocomplete,
} from "@react-google-maps/api";
import { Search, MapPin, Navigation, X, Loader2 } from "lucide-react";

interface LocationPickerProps {
  onConfirm: (address: string, lat: number, lng: number) => void;
  onClose: () => void;
  initialLat?: number;
  initialLng?: number;
}

const libraries: ("places" | "drawing" | "geometry" | "localContext" | "visualization")[] = ["places"];

const mapContainerStyle = {
  width: "100%",
  height: "400px",
  borderRadius: "1rem",
};

const defaultCenter = {
  lat: 24.8607, // Default to Karachi/Pakistan if no initial
  lng: 67.0011,
};

export default function LocationPicker({ onConfirm, onClose, initialLat, initialLng }: LocationPickerProps) {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    // libraries,
  });

  const [center, setCenter] = useState({
    lat: initialLat || defaultCenter.lat,
    lng: initialLng || defaultCenter.lng,
  });
  const [address, setAddress] = useState("");
  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
  const [markerPos, setMarkerPos] = useState(center);
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);

  const onAutocompleteLoad = (autocompleteInstance: google.maps.places.Autocomplete) => {
    setAutocomplete(autocompleteInstance);
  };

  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      if (place.geometry && place.geometry.location) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        const newPos = { lat, lng };
        setCenter(newPos);
        setMarkerPos(newPos);
        setAddress(place.formatted_address || "");
      }
    }
  };

  const reverseGeocode = useCallback((lat: number, lng: number) => {
    if (!window.google) return;
    setIsReverseGeocoding(true);
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ location: { lat, lng } }, (results, status) => {
      setIsReverseGeocoding(false);
      if (status === "OK" && results && results[0]) {
        setAddress(results[0].formatted_address);
      }
    });
  }, []);

  const onMarkerDragEnd = (e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      const lat = e.latLng.lat();
      const lng = e.latLng.lng();
      setMarkerPos({ lat, lng });
      reverseGeocode(lat, lng);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const newPos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setCenter(newPos);
        setMarkerPos(newPos);
        reverseGeocode(newPos.lat, newPos.lng);
      });
    }
  };

  if (loadError) return <div className="p-4 text-red-500">Error loading maps. Check your API key.</div>;
  if (!isLoaded) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin w-10 h-10 text-red-600" /></div>;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="bg-[#EA002A] p-6 text-white">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3 mb-2">
            <MapPin className="w-8 h-8" />
            <h2 className="text-2xl font-black uppercase tracking-tight">Select Delivery Location</h2>
          </div>
          <p className="text-white/80 text-sm">Fine-tune your location for accurate delivery</p>
        </div>

        <div className="p-6">
          {/* Search Box */}
          <div className="relative mb-6">
            <Autocomplete onLoad={onAutocompleteLoad} onPlaceChanged={onPlaceChanged}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search for your area, street or building..."
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-[#EA002A] focus:bg-white transition-all text-gray-800 font-medium"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            </Autocomplete>
          </div>

          {/* Map */}
          <div className="relative border-4 border-gray-50 rounded-2xl overflow-hidden mb-6 shadow-inner">
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={center}
              zoom={15}
              options={{
                disableDefaultUI: true,
                zoomControl: true,
              }}
            >
              <Marker
                position={markerPos}
                draggable={true}
                onDragEnd={onMarkerDragEnd}
                animation={window.google.maps.Animation.DROP}
              />
            </GoogleMap>
            
            <button
              onClick={getCurrentLocation}
              className="absolute bottom-6 left-6 bg-white text-gray-800 p-3 rounded-full shadow-xl hover:bg-gray-50 active:scale-95 transition-all border border-gray-100 flex items-center gap-2 font-bold text-xs uppercase"
            >
              <Navigation className="w-5 h-5 text-[#EA002A]" />
              Locate Me
            </button>
          </div>

          {/* Selected Address Display */}
          <div className="bg-gray-50 p-4 rounded-xl mb-6 flex gap-3 items-start border border-gray-100">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <MapPin className="text-[#EA002A] w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Current Selection</p>
              <p className="text-gray-800 font-semibold leading-relaxed">
                {isReverseGeocoding ? (
                  <span className="flex items-center gap-2 text-gray-400 italic">
                    <Loader2 className="w-4 h-4 animate-spin" /> Fetching address...
                  </span>
                ) : address || "Pin your location on the map"}
              </p>
            </div>
          </div>

          <button
            onClick={() => onConfirm(address, markerPos.lat, markerPos.lng)}
            disabled={!address || isReverseGeocoding}
            className="w-full bg-[#EA002A] text-white py-5 rounded-xl font-black text-lg shadow-lg shadow-red-200 hover:bg-red-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3 uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirm & Continue
          </button>
        </div>
      </div>
    </div>
  );
}
