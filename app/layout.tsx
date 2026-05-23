

import Navbar from "@/components/HeaderFooter/Navbar";
import "./globals.css";
import Footer from "@/components/HeaderFooter/Footer";




export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
      
        <Navbar/>
        {children}
        <Footer/>
        
      </body>
    </html>
  );
}
