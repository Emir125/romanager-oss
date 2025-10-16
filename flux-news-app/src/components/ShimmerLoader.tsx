import React from 'react';
import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const ShimmerContainer = styled.div`
  background: ${props => props.theme.colors.surface};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.base};
  margin: ${props => props.theme.spacing[3]};
  overflow: hidden;
`;

const ShimmerImage = styled.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(
    90deg,
    ${props => props.theme.colors.border} 25%,
    ${props => props.theme.colors.textSecondary}20 50%,
    ${props => props.theme.colors.border} 75%
  );
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
`;

const ShimmerContent = styled.div`
  padding: ${props => props.theme.spacing[4]};
`;

const ShimmerLine = styled.div<{ width?: string; height?: string; margin?: string }>`
  background: linear-gradient(
    90deg,
    ${props => props.theme.colors.border} 25%,
    ${props => props.theme.colors.textSecondary}20 50%,
    ${props => props.theme.colors.border} 75%
  );
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
  border-radius: ${props => props.theme.borderRadius.sm};
  width: ${props => props.width || '100%'};
  height: ${props => props.height || '16px'};
  margin: ${props => props.margin || '0 0 8px 0'};
`;

const ShimmerFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: ${props => props.theme.spacing[3]};
`;

interface ShimmerLoaderProps {
  count?: number;
}

const ShimmerLoader: React.FC<ShimmerLoaderProps> = ({ count = 3 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <ShimmerContainer key={index}>
          <ShimmerImage />
          <ShimmerContent>
            <ShimmerLine height="20px" margin="0 0 12px 0" />
            <ShimmerLine height="16px" margin="0 0 8px 0" />
            <ShimmerLine height="16px" margin="0 0 8px 0" />
            <ShimmerLine height="16px" width="80%" margin="0 0 16px 0" />
            
            <ShimmerFooter>
              <ShimmerLine width="60px" height="12px" margin="0" />
              <ShimmerLine width="40px" height="12px" margin="0" />
            </ShimmerFooter>
          </ShimmerContent>
        </ShimmerContainer>
      ))}
    </>
  );
};

export default ShimmerLoader;