import { Poll } from '@/types/api';

export const isPollOpen = (closesAt: Poll['closesAt']) => closesAt > Date.now();
