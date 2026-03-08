export const loadSalesData = async () => {
  try {
    const response = await fetch('/api/sales');
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error loading sales data via API:', error);
    return [];
  }
};

