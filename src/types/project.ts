export type ProjectColor = {
  bg: string;
  tint: string;
  border: string;
  text: string;
  accent: string;
};

export type ProjectPost = {
  id: string;
  user: string;
  text: string;
  avatar: string;
};

export type Project = {
  id: string;
  title: string;
  color: ProjectColor;
  progress: number; // 0..1
  next: string;
  deadline?: string; // ISO
  posts: ProjectPost[];
};
