"use client"
import { createContext, useState, useContext, ReactNode } from "react";

interface ClickState {
  header: boolean;
  description: boolean;
}

interface RoleContextType {
  click: ClickState;
  setClick: React.Dispatch<React.SetStateAction<ClickState>>;
  activeComponent: string | null;
  setActiveComponent: (componentName: string | null) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [click, setClick] = useState<ClickState>({
    header: false,
    description: false,
  });

  const [activeComponent, setActiveComponent] = useState<string | null>(null);

  return (
    <RoleContext.Provider value={{ click, setClick, activeComponent, setActiveComponent }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  return context;
};
