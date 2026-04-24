export const calculatePrice = (
  serviceType: string,
  _distanceKm: number, // Prefixed with _ to ignore unused warning
  options: Record<string, any>
): number => {
  // Fixed pricing rules as per user request
  
  if (serviceType === 'truck') {
    if (options.capacity === '5_ton') return 500;
    if (options.capacity === '10_ton') return 700;
    return 400; 
  }
  
  if (serviceType === 'water_tanker') {
    return 1000;
  }
  
  if (serviceType === 'car') {
    return 200;
  }
  
  return 200;
};
