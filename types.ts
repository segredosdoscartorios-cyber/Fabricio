
export enum View {
  Home = 'home',
  Gratuities = 'gratuities',
  Forms = 'forms',
  Scanner = 'scanner',
  Reader = 'reader',
  Links = 'links'
}

export interface FormState {
  fullName: string;
  rg: string;
  cpf: string;
  address: string;
  profession: string;
  maritalStatus: string;
  city: string;
  date: string;
  actType: string;
  income: string;
}

export interface LegalLink {
  name: string;
  url: string;
  description: string;
  category: string;
}
