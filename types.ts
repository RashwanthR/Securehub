
export enum UserRole {
  CLIENT = 'Client',
  MANAGER = 'Company Management',
  PM = 'Product Manager',
  EMPLOYEE = 'Employee'
}

export enum EncryptionAlgorithm {
  AES_256 = 'AES-256-GCM',
  ASCON_128 = 'ASCON-128'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
}

export interface ProjectFile {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedBy: string;
  timestamp: string;
  encryption: EncryptionAlgorithm;
  hash: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isEncrypted: boolean;
  algorithm: EncryptionAlgorithm;
  expiresAt?: number;
  isBurn?: boolean;
}

export interface Project {
  id: string;
  name: string;
  status: 'In Progress' | 'Review' | 'Completed';
  participants: UserRole[];
}
