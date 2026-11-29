import { Poll } from '@/types/api';

export const countVotes = (options: Poll['options']) =>
  options.reduce((total, option) => total + option.votes, 0);
