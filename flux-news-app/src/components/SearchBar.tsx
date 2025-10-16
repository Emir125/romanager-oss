import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useTranslation } from '../localization/simpleI18n';
import { debounce } from '../utils/helpers';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isVisible: boolean;
  onToggle: () => void;
}

const SearchContainer = styled.div<{ isVisible: boolean }>`
  position: relative;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  transition: all ${props => props.theme.animations.normal} ease;
  transform: ${props => props.isVisible ? 'scale(1)' : 'scale(0.95)'};
  opacity: ${props => props.isVisible ? 1 : 0};
  pointer-events: ${props => props.isVisible ? 'auto' : 'none'};
`;

const SearchInput = styled.input`
  width: 100%;
  padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[4]};
  padding-right: ${props => props.theme.spacing[10]};
  border: 2px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.full};
  background: ${props => props.theme.colors.surface};
  color: ${props => props.theme.colors.text};
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.base};
  font-weight: ${props => props.theme.typography.fontWeight.normal};
  outline: none;
  transition: all ${props => props.theme.animations.normal} ease;
  
  &:focus {
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px ${props => props.theme.colors.primary}20;
  }
  
  &::placeholder {
    color: ${props => props.theme.colors.textSecondary};
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  right: ${props => props.theme.spacing[4]};
  top: 50%;
  transform: translateY(-50%);
  color: ${props => props.theme.colors.textSecondary};
  font-size: ${props => props.theme.typography.fontSize.lg};
  pointer-events: none;
`;

const ClearButton = styled.button`
  position: absolute;
  right: ${props => props.theme.spacing[10]};
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  cursor: pointer;
  padding: ${props => props.theme.spacing[1]};
  border-radius: ${props => props.theme.borderRadius.full};
  transition: all ${props => props.theme.animations.normal} ease;
  
  &:hover {
    background: ${props => props.theme.colors.border};
    color: ${props => props.theme.colors.text};
  }
`;

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isVisible, onToggle }) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');

  // Debounced search function
  const debouncedSearch = debounce((searchQuery: string) => {
    onSearch(searchQuery);
  }, 300);

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      handleClear();
      onToggle();
    }
  };

  return (
    <SearchContainer isVisible={isVisible}>
      <SearchInput
        type="text"
        placeholder={t('home.searchPlaceholder')}
        value={query}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        autoFocus={isVisible}
      />
      {query && (
        <ClearButton onClick={handleClear} aria-label="Clear search">
          ✕
        </ClearButton>
      )}
      <SearchIcon>🔍</SearchIcon>
    </SearchContainer>
  );
};

export default SearchBar;