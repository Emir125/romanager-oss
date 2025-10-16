import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useTranslation } from '../localization/simpleI18n';
import AppStateManager from '../state/AppState';
import { ThemeMode, SupportedLanguage } from '../models/Article';

interface SettingsScreenProps {
  onBack: () => void;
}

const SettingsContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.colors.background};
`;

const Header = styled.header`
  background: ${props => props.theme.colors.surface};
  box-shadow: ${props => props.theme.shadows.sm};
  padding: ${props => props.theme.spacing[4]} 0;
  position: sticky;
  top: 0;
  z-index: ${props => props.theme.zIndex.sticky};
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing[4]};
  display: flex;
  align-items: center;
`;

const BackButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  cursor: pointer;
  padding: ${props => props.theme.spacing[2]};
  border-radius: ${props => props.theme.borderRadius.full};
  transition: all ${props => props.theme.animations.normal} ease;
  margin-right: ${props => props.theme.spacing[3]};
  
  &:hover {
    background: ${props => props.theme.colors.border};
    color: ${props => props.theme.colors.text};
  }
`;

const MainContent = styled.main`
  max-width: 800px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing[6]} ${props => props.theme.spacing[4]};
`;

const Section = styled.section`
  background: ${props => props.theme.colors.surface};
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing[6]};
  margin-bottom: ${props => props.theme.spacing[6]};
  box-shadow: ${props => props.theme.shadows.sm};
`;

const SectionTitle = styled.h2`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.xl};
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: ${props => props.theme.colors.text};
  margin: 0 0 ${props => props.theme.spacing[4]} 0;
`;

const SettingItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${props => props.theme.spacing[4]} 0;
  border-bottom: 1px solid ${props => props.theme.colors.border};
  
  &:last-child {
    border-bottom: none;
  }
`;

const SettingLabel = styled.div`
  flex: 1;
`;

const SettingTitle = styled.h3`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.base};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  color: ${props => props.theme.colors.text};
  margin: 0 0 ${props => props.theme.spacing[1]} 0;
`;

const SettingDescription = styled.p`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.normal};
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
`;

const Select = styled.select`
  background: ${props => props.theme.colors.background};
  border: 2px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.base};
  color: ${props => props.theme.colors.text};
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[3]};
  cursor: pointer;
  transition: all ${props => props.theme.animations.normal} ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px ${props => props.theme.colors.primary}20;
  }
`;

const ThemeOptions = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing[2]};
`;

const ThemeOption = styled.button<{ isActive: boolean }>`
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  border: 2px solid ${props => props.isActive ? props.theme.colors.primary : props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.base};
  background: ${props => props.isActive ? props.theme.colors.primary : 'transparent'};
  color: ${props => props.isActive ? 'white' : props.theme.colors.text};
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${props => props.theme.animations.normal} ease;
  
  &:hover {
    border-color: ${props => props.theme.colors.primary};
    background: ${props => props.isActive ? props.theme.colors.primary : props.theme.colors.primary}20;
  }
`;

const SettingsScreen: React.FC<SettingsScreenProps> = ({ onBack }) => {
  const { t } = useTranslation();
  const [state, setState] = useState(AppStateManager.getState());

  useEffect(() => {
    const unsubscribe = AppStateManager.subscribe(setState);
    return unsubscribe;
  }, []);

  const handleThemeChange = (themeMode: ThemeMode) => {
    AppStateManager.setThemeMode(themeMode);
  };

  const handleLanguageChange = (locale: SupportedLanguage) => {
    AppStateManager.setLocale(locale);
  };

  const supportedLanguages: SupportedLanguage[] = ['tr', 'en', 'es', 'fr', 'pt', 'ru', 'zh', 'ar', 'hi'];

  return (
    <SettingsContainer>
      <Header>
        <HeaderContent>
          <BackButton onClick={onBack} aria-label="Go back">
            ←
          </BackButton>
          <h1 style={{ margin: 0, fontSize: '20px', fontWeight: '600' }}>
            {t('settings.title')}
          </h1>
        </HeaderContent>
      </Header>

      <MainContent>
        <Section>
          <SectionTitle>{t('settings.language')}</SectionTitle>
          <SettingItem>
            <SettingLabel>
              <SettingTitle>{t('settings.language')}</SettingTitle>
              <SettingDescription>
                Choose your preferred language for the interface
              </SettingDescription>
            </SettingLabel>
            <Select
              value={state.locale}
              onChange={(e) => handleLanguageChange(e.target.value as SupportedLanguage)}
            >
              {supportedLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {t(`languages.${lang}`)}
                </option>
              ))}
            </Select>
          </SettingItem>
        </Section>

        <Section>
          <SectionTitle>{t('settings.theme')}</SectionTitle>
          <SettingItem>
            <SettingLabel>
              <SettingTitle>{t('settings.theme')}</SettingTitle>
              <SettingDescription>
                Choose your preferred theme appearance
              </SettingDescription>
            </SettingLabel>
            <ThemeOptions>
              {(['system', 'light', 'dark'] as ThemeMode[]).map((theme) => (
                <ThemeOption
                  key={theme}
                  isActive={state.themeMode === theme}
                  onClick={() => handleThemeChange(theme)}
                >
                  {t(`settings.themeOptions.${theme}`)}
                </ThemeOption>
              ))}
            </ThemeOptions>
          </SettingItem>
        </Section>

        <Section>
          <SectionTitle>{t('settings.sources')}</SectionTitle>
          <SettingItem>
            <SettingLabel>
              <SettingTitle>News Sources</SettingTitle>
              <SettingDescription>
                Manage your news sources and RSS feeds
              </SettingDescription>
            </SettingLabel>
            <div>
              <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
                Source management coming soon
              </p>
            </div>
          </SettingItem>
        </Section>
      </MainContent>
    </SettingsContainer>
  );
};

export default SettingsScreen;