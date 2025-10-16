import React from 'react';
import styled from 'styled-components';
import { useTranslation } from '../localization/simpleI18n';

interface ErrorRetryProps {
  error: string;
  onRetry: () => void;
  isOffline?: boolean;
}

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${props => props.theme.spacing[8]};
  text-align: center;
  min-height: 200px;
`;

const ErrorIcon = styled.div`
  font-size: 48px;
  margin-bottom: ${props => props.theme.spacing[4]};
  opacity: 0.5;
`;

const ErrorTitle = styled.h3`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.lg};
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: ${props => props.theme.colors.text};
  margin: 0 0 ${props => props.theme.spacing[2]} 0;
`;

const ErrorMessage = styled.p`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.normal};
  color: ${props => props.theme.colors.textSecondary};
  margin: 0 0 ${props => props.theme.spacing[4]} 0;
  max-width: 400px;
  line-height: ${props => props.theme.typography.lineHeight.normal};
`;

const RetryButton = styled.button`
  background: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${props => props.theme.borderRadius.base};
  padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[6]};
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${props => props.theme.animations.normal} ease;
  
  &:hover {
    background: ${props => props.theme.colors.primary}dd;
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const OfflineIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  margin-bottom: ${props => props.theme.spacing[4]};
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  background: ${props => props.theme.colors.warning}20;
  border: 1px solid ${props => props.theme.colors.warning}40;
  border-radius: ${props => props.theme.borderRadius.base};
  color: ${props => props.theme.colors.warning};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
`;

const ErrorRetry: React.FC<ErrorRetryProps> = ({ error, onRetry, isOffline = false }) => {
  const { t } = useTranslation();

  return (
    <ErrorContainer>
      {isOffline ? (
        <>
          <OfflineIndicator>
            <span>📡</span>
            <span>{t('home.offline')}</span>
          </OfflineIndicator>
          <ErrorIcon>🌐</ErrorIcon>
          <ErrorTitle>{t('home.offline')}</ErrorTitle>
          <ErrorMessage>
            {t('errors.networkError')}
          </ErrorMessage>
        </>
      ) : (
        <>
          <ErrorIcon>⚠️</ErrorIcon>
          <ErrorTitle>Oops!</ErrorTitle>
          <ErrorMessage>{error}</ErrorMessage>
        </>
      )}
      
      <RetryButton onClick={onRetry}>
        {t('home.retry')}
      </RetryButton>
    </ErrorContainer>
  );
};

export default ErrorRetry;