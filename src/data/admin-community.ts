export interface ReportedPost {
  title: string;
  author: string;
  authorName: string;
  category: string;
  reports: string | number;
  date: string;
}

export const reportedPosts: ReportedPost[] = [];
