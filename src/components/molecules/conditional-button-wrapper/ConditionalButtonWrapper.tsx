import React, { PropsWithChildren, ReactElement, cloneElement } from 'react';
import toast from 'services/notification/toast';

interface ConditionalWrapperProps extends PropsWithChildren {
  condition: boolean; // Shartni qabul qiladi
  message?: string; // Shart bajarilmaganida ko'rsatiladigan xabar
}

const ConditionalButtonWrapper: React.FC<ConditionalWrapperProps> = ({
  children,
  condition,
  message = 'Action is not allowed!'
}) => {
  const handleClick = (e: React.MouseEvent) => {
    if (!condition) {
      e.stopPropagation();
      toast.setMessage(message).setDesc('').error();
    }
  };

  // Children faqat React element bo'lishi kerak
  if (React.isValidElement(children)) {
    return cloneElement(children as ReactElement, {
      onClick: (e: React.MouseEvent) => {
        if (condition && children.props.onClick) {
          children.props.onClick(e); // Agar shart bajarilsa, onClick ishlaydi
        } else {
          handleClick(e); // Aks holda faqat toast
        }
      }
    });
  }

  return <>{children}</>; // Children React element bo'lmasa, oddiy render
};

export default ConditionalButtonWrapper;
