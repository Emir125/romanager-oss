import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { useTranslation } from '../localization/simpleI18n';

interface SplashScreenProps {
  onComplete: () => void;
}

const logoFloat = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const logoPulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

const SplashContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${props => props.theme.colors.background};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: ${props => props.theme.zIndex.modal};
`;

const LogoContainer = styled.div`
  animation: ${logoFloat} 2s ease-in-out infinite;
`;

const Logo = styled.div`
  font-size: 64px;
  font-weight: bold;
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing[4]};
  animation: ${logoPulse} 1.5s ease-in-out infinite;
`;

const AppTitle = styled.h1`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize['3xl']};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.text};
  margin: 0 0 ${props => props.theme.spacing[2]} 0;
  text-align: center;
`;

const AppSubtitle = styled.p`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.lg};
  font-weight: ${props => props.theme.typography.fontWeight.normal};
  color: ${props => props.theme.colors.textSecondary};
  margin: 0 0 ${props => props.theme.spacing[8]} 0;
  text-align: center;
`;

const LoadingDots = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing[2]};
`;

const Dot = styled.div<{ delay: number }>`
  width: 8px;
  height: 8px;
  background: ${props => props.theme.colors.primary};
  border-radius: 50%;
  animation: ${logoPulse} 1.4s ease-in-out infinite;
  animation-delay: ${props => props.delay}s;
`;

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 300); // Wait for fade out animation
    }, 3000); // 3 second splash screen

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) {
    return null;
  }

  return (
    <SplashContainer>
      <LogoContainer>
        <Logo>📰</Logo>
      </LogoContainer>
      <AppTitle>{t('app.title')}</AppTitle>
      <AppSubtitle>{t('app.subtitle')}</AppSubtitle>
      <LoadingDots>
        <Dot delay={0} />
        <Dot delay={0.2} />
        <Dot delay={0.4} />
      </LoadingDots>
    </SplashContainer>
  );
};

export default SplashScreen;