import './globals.css';

export const metadata = {
  title: 'SNAPMAP — اكتشف المصورين',
  description: 'اكتشف المصورين ومواقع التصوير بالقرب منك',
};

export default function RootLayout({ children }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
