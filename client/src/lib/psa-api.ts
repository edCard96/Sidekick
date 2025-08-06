export interface PsaApiResponse {
  PSACert?: {
    CertNumber: string;
    CardGrade: string;
    GradeDescription: string;
    Subject: string;
    Brand: string;
    Year: string;
    Category: string;
    CardNumber: string;
    TotalPopulation: number;
    PopulationHigher: number;
  };
}

export async function verifyPsaCertificate(certNumber: string): Promise<PsaApiResponse> {
  // Use our backend API endpoint instead of calling PSA directly
  const response = await fetch(`/api/psa/verify/${certNumber}`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Verification failed');
  }

  const data = await response.json();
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
