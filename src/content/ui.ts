// The portfolio's interface text. What it says about the work is in portfolio.ts and portfolio.vi.ts.
import type { Lang } from 'src/configs/lang';
import { siteMetadata } from 'src/configs/siteMetadata';

const en = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  imageAlt: siteMetadata.portfolioImage.alt,
  caseStudyBy: 'a case study by Peter Present',
  skip: 'Skip to content',
  mainNav: 'Main',
  nav: { work: 'Work', writing: 'Writing', skills: 'Skills', contact: 'Contact' },
  newTab: '(opens in a new tab)',
  technologies: 'Technologies',
  viewSource: 'View source',
  playful: 'Prefer something playful?',
  room: 'Step into the room →',
  hello: 'Hi, my name is',
  callMe: 'but you can call me',
  email: 'Email',
  selectedWork: 'Selected work',
  otherWork: 'Other work',
  readCaseStudy: 'Read the case study',
  reachMe: 'The fastest way to reach me is email:',
  askForCv:
    'For my CV and work history, send me a line and I’ll reply with it. I’m also happy to walk through any of these projects in more depth.',
  onThisPage: 'On this page',
  allWork: '← All work',
  caseStudy: 'Case study',
  role: 'Role',
  year: 'Year',
  stack: 'Stack',
  links: 'Links',
  tradeOffs: 'Trade-offs',
  gain: 'Gain',
  cost: 'Cost',
  nextCaseStudy: 'Next case study',
};

const vi: typeof en = {
  title: 'Phạm Hồng Phúc (Peter Present) — Kỹ sư phần mềm',
  description:
    'Phạm Hồng Phúc (Pham Hong Phuc, Peter Present), kỹ sư phần mềm full-stack. Các dự án: nền tảng mentor trên Postgres, khôi phục ví bằng zero-knowledge, thế giới sinh từ seed.',
  imageAlt:
    'Phạm Hồng Phúc, kỹ sư phần mềm, bên cạnh một thị trấn ven biển nhiều màu và một bản đồ giả tưởng lấy từ các dự án',
  caseStudyBy: 'bài viết về dự án của Peter Present',
  skip: 'Tới nội dung chính',
  mainNav: 'Điều hướng chính',
  nav: { work: 'Dự án', writing: 'Viết', skills: 'Kỹ năng', contact: 'Liên hệ' },
  newTab: '(mở trong tab mới)',
  technologies: 'Công nghệ',
  viewSource: 'Xem mã nguồn',
  playful: 'Thích thứ gì vui hơn?',
  room: 'Bước vào căn phòng →',
  hello: 'Xin chào, tôi là',
  callMe: 'bạn có thể gọi tôi là',
  email: 'Email',
  selectedWork: 'Dự án tiêu biểu',
  otherWork: 'Dự án khác',
  readCaseStudy: 'Đọc về dự án',
  reachMe: 'Cách nhanh nhất để liên hệ với tôi là email:',
  askForCv:
    'Nếu bạn cần CV và quá trình làm việc, hãy nhắn tôi một dòng, tôi sẽ gửi lại. Tôi cũng sẵn lòng nói kỹ hơn về bất kỳ dự án nào ở đây.',
  onThisPage: 'Trong trang này',
  allWork: '← Tất cả dự án',
  caseStudy: 'Câu chuyện dự án',
  role: 'Vai trò',
  year: 'Năm',
  stack: 'Công nghệ',
  links: 'Liên kết',
  tradeOffs: 'Đánh đổi',
  gain: 'Được',
  cost: 'Mất',
  nextCaseStudy: 'Dự án tiếp theo',
};

const text = { en, vi };

export const ui = (lang: Lang) => text[lang];
