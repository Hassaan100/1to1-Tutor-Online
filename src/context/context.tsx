"use client";
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export interface AssessmentInitialData {
  country?: string | undefined;
  subject?: string | undefined;
  grade?: string | undefined;
  category?: string | undefined;
  topic?: string | undefined;
  pricingPlan?: string | undefined;
}

interface ContextData {
  isMenuOpen: boolean;
  toggleMobileMenu: () => void;
  showVideoModal: boolean;
  openVideoModal: () => void;
  closeVideoModal: () => void;
  modalImg: string;
  showImageModal: boolean;
  openImageModal: (img: string) => void;
  closeImageModal: () => void;
  isAssessmentModalOpen: boolean;
  assessmentData: AssessmentInitialData | null;
  openAssessmentModal: (data?: AssessmentInitialData) => void;
  closeAssessmentModal: () => void;
}

const Context = createContext<ContextData | undefined>(undefined);

interface ContextProviderProps {
  children: ReactNode;
}

export const ContextProvider: React.FC<ContextProviderProps> = ({
  children,
}) => {
  // Mobile Menu modal
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Video Modal Modal
  const [showVideoModal, setShowVideoModal] = useState<boolean>(false);

  const openVideoModal = () => {
    setShowVideoModal(true);
  };

  const closeVideoModal = () => {
    setShowVideoModal(false);
  };
  // Video Modal Modal
  const [modalImg, setModalImg] = useState<string>(
    ""
  );
  const [showImageModal, setShowImageModal] = useState<boolean>(false);

  const openImageModal = (img: string) => {
    setShowImageModal(true);
    setModalImg(img);
  };

  const closeImageModal = () => {
    setShowImageModal(false);
  };

  // Assessment Modal
  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState<boolean>(false);
  const [assessmentData, setAssessmentData] = useState<AssessmentInitialData | null>(null);

  const openAssessmentModal = (data?: AssessmentInitialData) => {
    setAssessmentData(data || null);
    setIsAssessmentModalOpen(true);
  };

  const closeAssessmentModal = () => {
    setIsAssessmentModalOpen(false);
    setAssessmentData(null);
  };

  // Return
  const contextValue: ContextData = {
    isMenuOpen,
    toggleMobileMenu,
    showVideoModal,
    openVideoModal,
    closeVideoModal,
    modalImg,
    showImageModal,
    openImageModal,
    closeImageModal,
    isAssessmentModalOpen,
    assessmentData,
    openAssessmentModal,
    closeAssessmentModal,
  };

  return <Context.Provider value={contextValue}>{children}</Context.Provider>;
};

export const useCustomContext = () => {
  const context = useContext(Context);
  if (!context) {
    throw new Error("useCustomContext must be used within an ContextProvider");
  }
  return context;
};
