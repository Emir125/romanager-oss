import React from 'react';
import styled from 'styled-components';
import { useTranslation } from '../localization/simpleI18n';

interface TabBarProps {
  activeTab: 'all' | 'local' | 'global';
  onTabChange: (tab: 'all' | 'local' | 'global') => void;
}

const TabContainer = styled.div`
  display: flex;
  background: ${props => props.theme.colors.surface};
  border-radius: ${props => props.theme.borderRadius.base};
  padding: ${props => props.theme.spacing[1]};
  margin: ${props => props.theme.spacing[4]} ${props => props.theme.spacing[4]} 0;
  box-shadow: ${props => props.theme.shadows.sm};
`;

const TabButton = styled.button<{ isActive: boolean }>`
  flex: 1;
  padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[4]};
  border: none;
  border-radius: ${props => props.theme.borderRadius.sm};
  background: ${props => props.isActive ? props.theme.colors.primary : 'transparent'};
  color: ${props => props.isActive ? 'white' : props.theme.colors.textSecondary};
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.isActive ? props.theme.typography.fontWeight.semibold : props.theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${props => props.theme.animations.normal} ease;
  
  &:hover {
    background: ${props => props.isActive ? props.theme.colors.primary : props.theme.colors.border};
    color: ${props => props.isActive ? 'white' : props.theme.colors.text};
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const TabBar: React.FC<TabBarProps> = ({ activeTab, onTabChange }) => {
  const { t } = useTranslation();

  const tabs = [
    { key: 'all' as const, label: t('home.tabs.all') },
    { key: 'local' as const, label: t('home.tabs.local') },
    { key: 'global' as const, label: t('home.tabs.global') },
  ];

  return (
    <TabContainer>
      {tabs.map((tab) => (
        <TabButton
          key={tab.key}
          isActive={activeTab === tab.key}
          onClick={() => onTabChange(tab.key)}
        >
          {tab.label}
        </TabButton>
      ))}
    </TabContainer>
  );
};

export default TabBar;