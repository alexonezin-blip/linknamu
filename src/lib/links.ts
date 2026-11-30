export type LinkItem = { id: string; title: string; description: string; url: string };

// TODO: 보여 주기용 더미 값입니다. 실제 프로필·링크로 교체하세요.
export const PROFILE = {
  name: "김폴로",
  bio: "세계 최강 바이브코더",
  photo: "/profile.svg",
};

export const LINKS: LinkItem[] = [
  { id: "github", title: "GitHub", description: "코드와 사이드 프로젝트", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", description: "경력과 이력", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", description: "개발 기록과 회고", url: "https://velog.io/" },
];
