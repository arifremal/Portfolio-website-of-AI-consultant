import { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

const queryClient = new QueryClient();

type AppProvidersProps = {
  children: ReactNode;
  /** Omit on the client — HelmetProvider wraps the app in main.tsx */
  withHelmet?: boolean;
};

export const AppProviders = ({ children, withHelmet = false }: AppProvidersProps) => {
  const content = (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  );

  if (withHelmet) {
    return <HelmetProvider>{content}</HelmetProvider>;
  }

  return content;
};
