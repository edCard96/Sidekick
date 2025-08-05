export interface PsaApiResponse {
  IsValidRequest: boolean;
  ServerMessage: string;
  Grade?: number;
  CardDetails?: any;
}

export async function verifyPsaCertificate(certNumber: string): Promise<PsaApiResponse> {
  const apiKey = import.meta.env.VITE_PSA_API_KEY;
  
  if (!apiKey) {
    throw new Error('PSA API key not configured');
  }

  const response = await fetch(`https://api.psacard.com/publicapi/cert/GetByCertNumber/${certNumber}`, {
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Invalid PSA API credentials');
    }
    throw new Error(`PSA API request failed: ${response.status}`);
  }

  const data: PsaApiResponse = await response.json();
  
  if (!data.IsValidRequest) {
    throw new Error(data.ServerMessage || 'Invalid certificate number');
  }

  if (data.ServerMessage === "No data found") {
    throw new Error('Certificate not found in PSA database');
  }

  return data;
}

export function formatPsaGrade(grade: number | null | undefined): string {
  if (!grade) return 'N/A';
  
  const gradeMap: { [key: number]: string } = {
    10: 'Gem Mint',
    9: 'Mint',
    8: 'Near Mint-Mint',
    7: 'Near Mint',
    6: 'Excellent-Mint',
    5: 'Excellent',
    4: 'Very Good-Excellent',
    3: 'Very Good',
    2: 'Good',
    1: 'Poor'
  };

  return gradeMap[grade] || `Grade ${grade}`;
}
