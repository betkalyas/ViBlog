import React, { useState, useCallback } from 'react';
import { Input, AutoComplete, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { Project, BlogPost } from '../../types';

const { Option } = Select;

interface SearchItem {
  value: string;
  label: string;
  type: 'project' | 'blog';
  id: string;
}

interface SearchBarProps {
  projects: Project[];
  blogPosts: BlogPost[];
  onProjectSelect?: (id: string) => void;
  onBlogSelect?: (id: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  projects, 
  blogPosts, 
  onProjectSelect, 
  onBlogSelect 
}) => {
  const [searchText, setSearchText] = useState('');
  const [searchResults, setSearchResults] = useState<SearchItem[]>([]);
  const [searchType, setSearchType] = useState<'all' | 'project' | 'blog'>('all');

  // Generate search index
  const generateSearchIndex = useCallback(() => {
    const items: SearchItem[] = [];
    
    // Add projects to search index
    projects.forEach(project => {
      items.push({
        value: `${project.title} - ${project.description}`,
        label: `${project.title} (Projet)`,
        type: 'project',
        id: project.id
      });
    });
    
    // Add blog posts to search index
    blogPosts.forEach(post => {
      items.push({
        value: `${post.title} - ${post.description}`,
        label: `${post.title} (Blog)`,
        type: 'blog',
        id: post.id
      });
    });
    
    return items;
  }, [projects, blogPosts]);

  // Perform search
  const performSearch = useCallback((text: string, type: 'all' | 'project' | 'blog') => {
    if (!text.trim()) {
      setSearchResults([]);
      return;
    }
    
    const searchIndex = generateSearchIndex();
    const lowerText = text.toLowerCase();
    
    const results = searchIndex.filter(item => {
      // Filter by type
      if (type !== 'all' && item.type !== type) {
        return false;
      }
      
      // Filter by search text
      return item.value.toLowerCase().includes(lowerText);
    });
    
    setSearchResults(results.slice(0, 10)); // Limit to 10 results
  }, [generateSearchIndex]);

  // Handle search input change
  const handleSearchChange = (value: string) => {
    setSearchText(value);
    performSearch(value, searchType);
  };

  // Handle search type change
  const handleTypeChange = (value: 'all' | 'project' | 'blog') => {
    setSearchType(value);
    performSearch(searchText, value);
  };

  // Handle selection
  const handleSelect = (value: string) => {
    const selectedItem = searchResults.find(item => item.label === value);
    if (selectedItem) {
      if (selectedItem.type === 'project' && onProjectSelect) {
        onProjectSelect(selectedItem.id);
      } else if (selectedItem.type === 'blog' && onBlogSelect) {
        onBlogSelect(selectedItem.id);
      }
      setSearchText('');
      setSearchResults([]);
    }
  };

  return (
    <div className="search-bar-container">
      <div className="search-controls">
        <Select
          value={searchType}
          onChange={handleTypeChange}
          className="search-type-select"
          size="large"
        >
          <Option value="all">Tout</Option>
          <Option value="project">Projets</Option>
          <Option value="blog">Blog</Option>
        </Select>
        <AutoComplete
          value={searchText}
          options={searchResults.map(item => ({ value: item.label }))}
          onSelect={handleSelect}
          onSearch={handleSearchChange}
          className="search-input"
          size="large"
        >
          <Input
            suffix={<SearchOutlined />}
            placeholder="Rechercher des projets ou des articles de blog..."
            allowClear
          />
        </AutoComplete>
      </div>
    </div>
  );
};

export default SearchBar;