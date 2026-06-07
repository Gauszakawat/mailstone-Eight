"use client";
import { ThemeProvider } from "next-themes";

const Nextthemeprovier = ({children}) => {
    return (
        <ThemeProvider attribute="class" defaultTheme="light">
      {children}
    </ThemeProvider>
    );
};

export default Nextthemeprovier;