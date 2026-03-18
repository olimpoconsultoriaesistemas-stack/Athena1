export interface TaxData {
  period: string;
  pgdas: {
    revenue: number;
    icmsRate: number;
    pisCofinsRate: number;
    icmsPaid: number;
    pisCofinsPaid: number;
  };
  xmlNotes: {
    totalRevenue: number;
    icmsExemptRevenue: number;
    pisCofinsExemptRevenue: number;
  };
}

export interface Company {
  id: string;
  name: string;
  cnpj: string;
  data: TaxData[];
}
