import axios from 'axios';

export const getDistanceMatrix = async (
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number }
): Promise<{ distance: number; duration: string }> => {
  try {
    // Using OSRM (Open Source Routing Machine) - Free Routing
    const url = `https://router.project-osrm.org/route/v1/driving/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=false`;
    
    const response = await axios.get(url);
    
    if (response.data.code === 'Ok' && response.data.routes.length > 0) {
      const route = response.data.routes[0];
      const distanceKm = route.distance / 1000;
      const durationSeconds = route.duration;
      
      const hours = Math.floor(durationSeconds / 3600);
      const minutes = Math.floor((durationSeconds % 3600) / 60);
      
      let durationText = '';
      if (hours > 0) durationText += `${hours} hr `;
      durationText += `${minutes} min`;

      return {
        distance: distanceKm,
        duration: durationText,
      };
    } else {
      throw new Error('Could not calculate route');
    }
  } catch (error) {
    console.error('Routing error:', error);
    // Fallback to straight line distance if OSRM fails
    const R = 6371; // Earth's radius in km
    const dLat = (destination.lat - origin.lat) * Math.PI / 180;
    const dLon = (destination.lng - origin.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(origin.lat * Math.PI / 180) * Math.cos(destination.lat * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c * 1.2; // 1.2 is a rough road correction factor
    
    return {
      distance,
      duration: `${Math.round(distance * 2)} min`, // Very rough estimate
    };
  }
};
