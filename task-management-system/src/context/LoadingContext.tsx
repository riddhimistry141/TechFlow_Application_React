import { createContext, useContext, useState, type ReactNode } from "react";

type LoadingContextType = {
  loading: boolean;
  text: string;

  showLoader: (text?: string) => void;
  hideLoader: () => void;
};

const LoadingContext = createContext<LoadingContextType | undefined>(
  undefined,
);

export function LoadingProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("Loading...");

  const showLoader = (message = "Loading...") => {
    // Set the message and enable the loading overlay.
    setText(message);
    setLoading(true);
  };

  const hideLoader = () => {
    // Hide the global loading overlay.
    setLoading(false);
  };

  return (
    <LoadingContext.Provider
      value={{
        loading,
        text,
        showLoader,
        hideLoader,
      }}
    >
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const context = useContext(LoadingContext);

  if (!context) {
    throw new Error("useLoading must be used inside LoadingProvider");
  }

  return context;
}
